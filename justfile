start:
  pnpm exec eleventy --serve

build:
  pnpm exec eleventy

clean:
  rm -rf _site

# deploy: Netlify will automatically deploy when pushed to `main` branch.
