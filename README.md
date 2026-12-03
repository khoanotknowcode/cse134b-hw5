# Web Components, APIs, and Static Site Generation

## Run Static Site Generation

1. Check node version: (only node >= 18 works)
```bash
node --version
```

2. Install eleventy:
```bash
cd ssg-exercise
npm install
```

3. Build:
```bash
npx @11ty/eleventy
```

4. Preview, then open:
```bash
npx @11ty/eleventy --serve
```
- Home: http://localhost:8080/
- About: http://localhost:8080/about/

5. More info @ [Eleventy](https://www.11ty.dev/docs/)