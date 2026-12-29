# AshTown

A static site that lists projects, with links and downloads. There is no build step.

## Add a project

1. Open `projects.js`.
2. Copy one `{ ... }` block and fill in the name, description, links and downloads.
3. Remove `placeholder: true`, and pick a `district` if you want a certain picture.
4. For a download, put the file in `downloads/` and use its path, such as `downloads/my-project.zip`.
5. Commit and push.

GitHub refuses files over 100 MB. For bigger ones, attach the file to a GitHub release and add its address under `links`.

## Preview

Open `index.html` in a browser.

## Files

- `projects.js`: the projects
- `index.html`: the page and its introduction
- `style.css`: colors and layout
- `town.js`: draws the city and the project pictures

## Go back to the space look

The earlier space design is in `space/` and online at `/space/`. It shows the same projects. To make it the main page again:

```bash
cp space/style.css space/town.js . && sed -e '/<base href/d' -e 's|"space/|"|g' space/index.html > index.html && git checkout space-city -- favicon.svg
```

Then commit and push.
