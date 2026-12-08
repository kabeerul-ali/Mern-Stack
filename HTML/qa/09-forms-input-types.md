# HTML Forms — Interview QA

## Questions and answers

1. **What is an HTML form?**  
   It collects user input and submits it to a destination.

2. **Which attribute identifies a field in submitted form data?**  
   `name`.

3. **Which input type is used for a password?**  
   `type="password"`.

4. **What is the difference between GET and POST?**  
   GET commonly puts parameters in the URL; POST sends data in the request body.

5. **What is the difference between radio and checkbox?**  
   Radio buttons select one option in a same-name group; checkboxes allow independent selections.

6. **What is the purpose of required?**  
   It requires a value before normal browser submission.

7. **Why connect label and input using for and id?**  
   It improves accessibility and makes the label clickable.

8. **What is the purpose of name?**  
   It provides the key for the submitted form value.

9. **What is the difference between input and textarea?**  
   Input is generally single-line; textarea accepts multi-line text.

10. **What does multipart/form-data do?**  
    It encodes form submissions so they can include file data.

11. **What are fieldset and legend?**  
    They group related controls and provide a caption for the group.

12. **Does accept secure a file upload?**  
    No. It is a picker hint; the server must validate uploaded files.

13. **Does browser validation replace server validation?**  
    No. Client-side checks can be bypassed, so the server must validate too.

## Practical assessment

Build a responsive student admission form with full name, email, password, phone, date of birth, gender, skills, course, profile image, address, terms, and submit/reset controls. Use external CSS, associated labels, meaningful names, and fieldset/legend.

## Self-check

- [ ] I can explain common input types.
- [ ] I know why name and id are different.
- [ ] I can connect labels to controls.
- [ ] I can build radio and checkbox groups.
- [ ] I can create a dropdown and textarea.
- [ ] I know the purpose of action, method, and enctype.
- [ ] I understand why server-side validation is necessary.
