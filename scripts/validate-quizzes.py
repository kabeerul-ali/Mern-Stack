"""Verify the versioned, topic-aligned MCQ bank using only Python's standard library."""
import argparse
import json
from collections import Counter
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[1])
parser.add_argument('--tracker', type=Path, default=None)
args = parser.parse_args()
root = args.root
tracker = json.loads((args.tracker or root/'ROADMAP-CONTENT-TRACKER.json').read_text(encoding='utf-8'))
manifest = json.loads((root/'QUIZ-MANIFEST.json').read_text(encoding='utf-8'))
expected = {}
for phase in tracker['phases']:
    for item in phase['topics']:
        subject = item['notes'][0].split('/')[0]
        key = f"{subject}/{item['number']:02d}"
        assert key not in expected, key
        expected[key] = (phase['phase'], item)

seen_ids = set()
seen_questions = set()
subject_counts = Counter()
kind_counts = Counter()
difficulty_counts = Counter()
assert manifest['schemaVersion'] == 1
assert manifest['questionsPerTopic'] == 20
assert manifest['topicCount'] == len(expected) == len(manifest['topics'])
assert {t['id'] for t in manifest['topics']} == set(expected)
assert len({t['path'] for t in manifest['topics']}) == len(expected)
for item in manifest['topics']:
    key = item['id']
    phase, topic = expected[key]
    path = root/item['path']
    assert path.is_file(), key
    assert path.parent == root/key.split('/')[0]/'quiz', key
    bank = json.loads(path.read_text(encoding='utf-8'))
    assert bank['schemaVersion'] == 1 and bank['id'] == key
    assert bank['phase'] == phase == item['phase']
    assert bank['topicNumber'] == topic['number'] == item['topicNumber']
    assert bank['title'] == topic['topic'] == item['title']
    assert bank['lessonPaths'] == topic['notes'] == item['lessonPaths']
    assert bank['qaPaths'] == topic['qa'] == item['qaPaths']
    assert bank['questionCount'] == item['questionCount'] == len(bank['questions']) == 20, key
    answers = Counter()
    levels = set()
    for index, q in enumerate(bank['questions'], 1):
        ident = f'{key}/{index:02d}'
        assert q['id'] == ident and ident not in seen_ids
        seen_ids.add(ident)
        assert isinstance(q['prompt'], str) and q['prompt'].strip(), ident
        assert len(q['options']) == 4, ident
        assert all(isinstance(x, str) and x.strip() for x in q['options']), ident
        assert len({x.strip().casefold() for x in q['options']}) == 4, ident
        assert type(q['answerIndex']) is int and 0 <= q['answerIndex'] < 4, ident
        assert isinstance(q['explanation'], str) and q['explanation'].strip(), ident
        assert q['difficulty'] in {'beginner', 'intermediate', 'advanced'}, ident
        assert q['kind'] in {'interview','concept','workflow','code-completion','application','reasoning','section-review','scenario','code-output'}, ident
        for link in [q['source']] + ([q['secondarySource']] if 'secondarySource' in q else []):
            assert link['path'] in topic['notes'] + topic['qa'], ident
            assert link['section'].strip() and link['evidence'].strip(), ident
        if 'code' in q:
            assert q['code'].strip() and q['language'].strip(), ident
        signature = (q['prompt'].strip().casefold(), q.get('code','').strip(), tuple(sorted(x.casefold() for x in q['options'])))
        assert signature not in seen_questions, ident
        seen_questions.add(signature)
        answers[q['answerIndex']] += 1
        levels.add(q['difficulty'])
        kind_counts[q['kind']] += 1
        difficulty_counts[q['difficulty']] += 1
        subject_counts[bank['subject']] += 1
    assert answers == Counter({0: 5, 1: 5, 2: 5, 3: 5}), key
    assert levels == {'beginner','intermediate','advanced'}, (key, levels)
    assert any(q['kind'] in ('scenario','code-output') for q in bank['questions']), key
assert manifest['questionCount'] == len(seen_ids) == 20 * len(expected)
print(f'PASS: {len(subject_counts)} subjects, {len(expected)} roadmap topics, {len(seen_ids)} MCQs.')
print('Questions by subject:', dict(subject_counts))
print('Question types:', dict(kind_counts))
print('Difficulty:', dict(difficulty_counts))
