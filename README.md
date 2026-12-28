<p align="center"><img src="docs/assets/banner.png" alt="lambda-helper.ts: Generate GitHub header images in SVG or PNG on AWS Lambda" width="880"></p>
<p align="center"><strong>Generate GitHub header images in SVG or PNG on AWS Lambda</strong></p>
<p align="center"><a href="https://github.com/conao3/lambda-helper.ts/stargazers"><img src="https://img.shields.io/github/stars/conao3/lambda-helper.ts?style=flat" alt="GitHub stars"></a></p>
<p align="center"><a href="#quick-start">Quick Start</a> | <a href="#api-endpoints">API Endpoints</a> | <a href="#license">License</a></p>
<h1>lambda-helper.ts</h1>

Maintaining uniform header banners across multiple GitHub repositories becomes repetitive when every title requires a manually exported image file. `lambda-helper.ts` is a TypeScript AWS Lambda service built with Serverless Framework, Node 24, webpack, and `sharp` that renders 1000x170 GitHub header images on demand in SVG or PNG.

## Quick start

Clone the repository, install dependencies, and deploy to AWS Lambda with Serverless Framework:

```bash
git clone https://github.com/conao3/lambda-helper.ts.git
cd lambda-helper.ts
npm install
npx serverless deploy
```

## Example

Request an SVG or PNG header image from the deployed API Gateway base URL:

```bash
# Render a 1000x170 SVG header with default colors (FFF on 222)
curl -o header.svg "https://<api-endpoint>/header/my-project.svg"

# Render a 1000x170 PNG header with custom hex colors
curl -o header.png "https://<api-endpoint>/header/my-project.png?foreground=FFFFFF&background=1E293B"
```

## API endpoints

| Method and Path | Description |
| --- | --- |
| `GET /` | Root endpoint response. |
| `GET /hello` | Health and greeting check endpoint. |
| `GET /header/:str.svg` | Generates a 1000x170 SVG banner displaying `:str`. |
| `GET /header/:str.png` | Generates a 1000x170 PNG banner displaying `:str` via `sharp`. |

Query parameters for `/header/:str.svg` and `/header/:str.png`:

- `foreground`: Hex text color without `#` (default `FFF`; legacy `forground` alias is also accepted).
- `background`: Hex background color without `#` (default `222`).

## License

Licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE) for details.
