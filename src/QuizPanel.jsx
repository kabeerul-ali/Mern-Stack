import React, { useEffect, useRef, useState } from 'react';
import { loadQuiz } from './api.js';
import { emptyAttempt, restoreAttempt, quizScore, QUIZ_COUNT } from './quiz-model.js';
import './quiz.css';

const letter = index => String.fromCharCode(65 + index);
const storageKey = (bank, revision) => 'mern-stack-kabeerul:quiz:v1:' + revision + ':' + bank.id;
function readAttempt(bank, revision) {
  try { return restoreAttempt(bank, JSON.parse(sessionStorage.getItem(storageKey(bank, revision)))); }
  catch { return emptyAttempt(bank); }
}

export function QuizStart({onStart}) {
  return <section className="quiz-start" aria-label="Topic quiz">
    <div>
      <h2>Test your understanding</h2>
      <p>{QUIZ_COUNT} multiple-choice questions with explanations after submission.</p>
    </div>
    <button type="button" className="primary" onClick={onStart}>Start Quiz <span aria-hidden="true">→</span></button>
  </section>;
}

export function QuizPanel({subject, topic, revision, onLesson}) {
  const [state, setState] = useState({bank:null, error:null});
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setState({bank:null, error:null});
    loadQuiz(subject,topic,revision,controller.signal).then(bank => {
      if (!controller.signal.aborted) setState({bank,error:null});
    }).catch(error => {
      if (!controller.signal.aborted) setState({bank:null,error:error.message || 'The quiz could not be loaded.'});
    });
    return () => controller.abort();
  },[subject,topic,revision,attempt]);
  if (state.error) return <section className="lesson-error quiz-error" role="alert">
    <h2>Could not load this quiz</h2>
    <p>{state.error}</p>
    <div className="quiz-actions">
      <button type="button" className="primary" onClick={()=>setAttempt(n=>n+1)}>Try again</button>
      <button type="button" className="quiz-secondary" onClick={onLesson}>Back to Lesson</button>
    </div>
  </section>;
  if (!state.bank) return <div className="quiz-loading" role="status"><span className="loading-dot"/> Loading quiz from GitHub…</div>;
  return <QuizAttempt key={revision + ':' + state.bank.id} bank={state.bank} revision={revision} onLesson={onLesson}/>;
}

function QuestionCode({question}) {
  return question.code ? <pre className="quiz-code" tabIndex={0} aria-label={(question.language || 'Example') + ' code'}><code>{question.code}</code></pre> : null;
}

function QuizAttempt({bank, revision, onLesson}) {
  const [attempt, setAttempt] = useState(()=>readAttempt(bank, revision));
  const [review, setReview] = useState('all');
  const questionHeading = useRef(null);
  const resultHeading = useRef(null);
  const moveFocus = useRef(false);
  const score = quizScore(bank, attempt.answers);
  const count = score.total;
  const question = bank.questions[attempt.index];
  const remaining = count - score.answered;
  useEffect(() => {
    try { sessionStorage.setItem(storageKey(bank, revision), JSON.stringify(attempt)); }
    catch { /* The quiz still works if browser storage is unavailable. */ }
  },[attempt,bank,revision]);
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    const heading = attempt.submitted ? resultHeading.current : questionHeading.current;
    heading?.focus({preventScroll:true});
    const card = heading?.closest(attempt.submitted ? '.quiz-result-card' : '.quiz-question-card');
    (card || heading)?.scrollIntoView({block:'start',behavior:'instant'});
  },[attempt.index,attempt.submitted]);
  function go(index) {
    if (index < 0 || index >= count || index === attempt.index) return;
    moveFocus.current = true;
    setAttempt(prev=>({...prev,index}));
  }
  function choose(index) {
    setAttempt(prev => {
      if (prev.submitted) return prev;
      const answers = [...prev.answers];
      answers[prev.index] = index;
      return {...prev, answers};
    });
  }
  function submit() {
    if (remaining || attempt.submitted) return;
    moveFocus.current = true;
    setReview('all');
    setAttempt(prev=>({...prev, submitted:true}));
  }
  function retry() {
    moveFocus.current = true;
    setReview('all');
    setAttempt(emptyAttempt(bank));
  }

  if (attempt.submitted) {
    const visible = bank.questions.map((q,i)=>({q,i,correct:attempt.answers[i]===q.answerIndex}))
      .filter(item=>review==='all'||!item.correct);
    return <section className="topic-quiz quiz-results" aria-label="Quiz results">
      <div className="quiz-result-card">
        <div className="quiz-score-ring" style={{'--score':score.percent+'%'}} aria-hidden="true"><div><strong>{score.percent}%</strong><small>{score.correct}/{count}</small></div></div>
        <div className="quiz-result-summary">
          <h2 ref={resultHeading} tabIndex={-1}>Quiz complete</h2>
          <p>You answered <strong>{score.correct} of {count}</strong> questions correctly.</p>
          <div className="quiz-result-stats">
            <span className="quiz-correct-stat"><strong>{score.correct}</strong> Correct</span>
            <span className="quiz-incorrect-stat"><strong>{score.incorrect}</strong> Incorrect</span>
            <span><strong>{score.percent}%</strong> Score</span>
          </div>
          <div className="quiz-actions">
            <button type="button" className="primary" onClick={retry}>Retry Quiz</button>
            <button type="button" className="quiz-secondary" onClick={onLesson}>Back to Lesson</button>
          </div>
        </div>
      </div>
      <div className="quiz-review-heading">
        <h2>Answer review</h2>
        <div className="quiz-review-filters" role="group" aria-label="Review questions">
          <button type="button" aria-pressed={review==='all'} onClick={()=>setReview('all')}>All ({count})</button>
          <button type="button" aria-pressed={review==='incorrect'} onClick={()=>setReview('incorrect')}>Incorrect ({score.incorrect})</button>
        </div>
      </div>
      {!visible.length && <p className="quiz-perfect" role="status">All answers are correct. Great work!</p>}
      <div className="quiz-review-list">
        {visible.map(({q,i,correct})=><article className="quiz-review-card" key={q.id}>
          <div className="quiz-review-meta"><span>Question {i+1} of {count}</span><span className={correct?'quiz-tag correct':'quiz-tag incorrect'}>{correct?'Correct':'Incorrect'}</span></div>
          <h3>{q.prompt}</h3>
          <QuestionCode question={q}/>
          <ul className="quiz-review-options">
            {q.options.map((option,j)=>{
              const selected=attempt.answers[i]===j, answer=q.answerIndex===j;
              return <li key={j} className={answer?'answer-correct':selected?'answer-incorrect':''}>
                <span className="quiz-letter">{letter(j)}</span>
                <span className="quiz-option-text">{option}
                  {(answer||selected)&&<small>{answer&&selected?'Correct · Your answer':answer?'Correct answer':'Your answer'}</small>}
                </span>
              </li>;
            })}
          </ul>
          <div className="quiz-explanation"><h4>Explanation</h4><p>{q.explanation}</p></div>
        </article>)}
      </div>
      <div className="quiz-actions quiz-review-end">
        <button type="button" className="primary" onClick={retry}>Retry Quiz</button>
        <button type="button" className="quiz-secondary" onClick={onLesson}>Back to Lesson</button>
      </div>
    </section>;
  }
  return <section className="topic-quiz" aria-label="Topic quiz">
    <div className="quiz-top">
      <div className="quiz-progress-label"><h2>Topic Quiz</h2><span aria-live="polite">{score.answered} of {count} answered</span></div>
      <progress className="quiz-progress" value={score.answered} max={count} aria-label="Questions answered"/>
      <p className="quiz-instructions">Choose one answer per question. Review your answers before submitting.</p>
    </div>
    <div className="quiz-layout">
      <div className="quiz-question-card">
        <div className="quiz-question-meta"><span>Question {attempt.index+1} of {count}</span><span className={'quiz-difficulty '+question.difficulty}>{question.difficulty}</span></div>
        <h3 className="quiz-question-heading" tabIndex={-1} ref={questionHeading} id="quiz-question-prompt">{question.prompt}</h3>
        <QuestionCode question={question}/>
        <fieldset className="quiz-options" aria-labelledby="quiz-question-prompt">
          {question.options.map((option,i)=><label key={i} className={'quiz-option'+(attempt.answers[attempt.index]===i?' selected':'')}>
            <input type="radio" name={'question-'+question.id} value={i} checked={attempt.answers[attempt.index]===i} onChange={()=>choose(i)}/>
            <span className="quiz-letter" aria-hidden="true">{letter(i)}</span>
            <span className="quiz-option-text">{option}</span>
          </label>)}
        </fieldset>
        <div className="quiz-question-actions">
          <button type="button" className="quiz-secondary" disabled={attempt.index===0} onClick={()=>go(attempt.index-1)}><span aria-hidden="true">← </span>Previous</button>
          <button type="button" className="primary" disabled={attempt.index===count-1} onClick={()=>go(attempt.index+1)}>Next <span aria-hidden="true">→</span></button>
        </div>
      </div>
      <aside className="quiz-navigator" aria-label="Quiz question navigation">
        <h3>Questions</h3>
        <div className="quiz-palette">
          {bank.questions.map((q,i)=><button type="button" key={q.id}
            className={attempt.answers[i]!==null?'answered':''}
            aria-current={attempt.index===i?'step':undefined}
            aria-label={'Question '+(i+1)+', '+(attempt.answers[i]!==null?'answered':'unanswered')}
            onClick={()=>go(i)}>{i+1}</button>)}
        </div>
        <div className="quiz-legend"><span><i className="answered"/>Answered</span><span><i/>Unanswered</span></div>
        <button className="primary quiz-submit" type="button" disabled={remaining!==0} onClick={submit}>Submit Quiz</button>
        <p className="quiz-submit-note" role="status">{remaining ? remaining+' question'+(remaining===1?'':'s')+' remaining' : 'All questions answered. Ready to submit.'}</p>
      </aside>
    </div>
  </section>;
}
