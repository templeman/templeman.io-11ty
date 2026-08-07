start:
  pnpm exec eleventy --serve

build:
  pnpm exec eleventy

clean:
  rm -rf _site

deploy: build
  rsync -avz --delete _site/ templeman@templeman.io:/var/www/templeman.io/public/
