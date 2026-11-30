# personal-portfolio-website

A beginner portfolio site built with HTML, CSS and JavaScript. It has Home, About, Skills, Education, Achievements, Projects and a Contact form with JavaScript validation.

## Files
- `index.html` – page structure and content
- `style.css` – colours, layout, dark theme, responsive rules
- `script.js` – theme toggle, footer year, form validation

## Customize it
1. Search `index.html` for "Your Name", "Your College" and "Add" and replace them with your details.
2. Change colours in the `:root` block at the top of `style.css`.
3. Change the skill levels by editing each `value="..."` on the `<meter>` tags.
4. Replace the GitHub links in the Projects section.

## Run it locally
Open `index.html` in your browser. No build step is needed.

## Put it on GitHub
```bash
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/personal-portfolio-website.git
git push -u origin main
```
For GitHub Pages: repository Settings > Pages > deploy from the `main` branch, root folder.

## Host it on Amazon S3
1. In the S3 console, create a bucket (name it anything unique, for example `yourname-portfolio`).
2. On the bucket's Permissions tab, turn off "Block all public access" (this site is public).
3. On the Properties tab, turn on Static website hosting and set the index document to `index.html`.
4. Upload `index.html`, `style.css` and `script.js` to the bucket.
5. Add this bucket policy (Permissions > Bucket policy), replacing the bucket name:
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicRead",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::yourname-portfolio/*"
  }]
}
```
6. Open the "Bucket website endpoint" shown in the Static website hosting section.

The S3 website endpoint uses HTTP only. For HTTPS and a custom domain, add Amazon CloudFront later.

## Make the form send email (next step)
A static site cannot send email by itself. Options: a form service such as Formspree, or an AWS setup with API Gateway, Lambda and SES.

## Learning checklist
- [ ] Page structure with semantic HTML
- [ ] Navigation with anchor links
- [ ] CSS layout (grid and flexbox) and responsive design
- [ ] Form validation with JavaScript
- [ ] Static hosting on S3 or GitHub Pages
