# Personal portfolio

A lightweight, responsive portfolio inspired by a split-screen layout and a dark, coral-accented visual style. It runs as a static site: no build step, dependencies, or external hosting services are required.

## Personalize

Edit `content.js` to replace the example name, introduction, skills, projects, experience, education, and certificates with your own details. Each project, experience, education, or certificate is an object in its respective list; copy an object to add another, or use `[]` for an empty list. Keep quotes around text and commas between entries.

For each project, add its title, description, and technology tags. Set `url` to the full `https://` address of its public GitHub repository or project page, or leave it empty to show the project without a link. Only share code and details you have permission to publish.

For education, set `score` to text such as `"CGPA: 8.5/10"` or `"Percentage: 90%"`. Leave it empty to hide it.

Add your email address and full `https://` LinkedIn or GitHub URLs under `links`. Empty links are hidden. The contact button appears when an email address is provided and opens the visitor's email application; this site does not send messages itself.

### Certificate links

1. Create a `certificates` folder beside `index.html` and put a PDF or image inside it, for example `certificates/my-certificate.pdf`.
2. In `content.js`, set the matching certificate's field to `url: "certificates/my-certificate.pdf"`. Match the filename and capitalization exactly.
3. Upload the folder along with the rest of the site to GitHub. Once GitHub Pages is published, the link will work under your site's address, including any repository-name prefix.

Alternatively, set `url` to a full public `https://` credential link provided by the certificate issuer. Leave it empty to show the certificate without a link. Certificate links open in a new tab, leaving the portfolio open in the original tab. Anything committed to a public repository is public, so review documents and personal information before uploading.

The profile photo is `profile.jpg`. To adjust it, open `photo-editor.html` locally, select a photo, and use the sliders to preview its position. Download the result, rename it `profile.jpg`, and replace the existing file. Refresh the portfolio to check it; upload the replacement to GitHub to publish it. The editor works locally and does not upload photos or save changes to the site automatically. It is not a protected admin page, so leave `photo-editor.html` and `photo-editor.js` out of the published files if you want to keep the editor local.

The colors, layout, and typography can be adjusted in `styles.css`.

## Preview

Open `index.html` in a browser. JavaScript must be enabled to display the content.

## Publish on GitHub Pages

1. Create a GitHub repository and upload the site files, keeping them at the repository root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**. Select the branch containing the files (usually `main`) and the `/ (root)` folder, then save.
4. Wait for the deployment. The published address appears in the Pages settings. A repository named `USERNAME.github.io` normally publishes at `https://USERNAME.github.io/`; other repository names normally publish at `https://USERNAME.github.io/REPOSITORY/`.

Update `content.js` and commit the change to the publishing branch whenever you want to update the site. See [GitHub's Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) for details.
