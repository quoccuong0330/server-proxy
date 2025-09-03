<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

# Server Proxy

Một server NestJS đơn giản với module proxy để thực hiện GET và PATCH requests đến URL đích.

## Cài đặt

```bash
npm install
```

## Chạy

```bash
# Development mode với NestJS watch
npm run start:dev

# Development mode với Nodemon (khuyến nghị)
npm run start:nodemon

# Production mode
npm run start:prod
```

## Deploy lên Vercel

### 1. Cài đặt Vercel CLI

```bash
npm i -g vercel
```

### 2. Login vào Vercel

```bash
vercel login
```

### 3. Deploy

```bash
vercel
```

### 4. Hoặc deploy production

```bash
vercel --prod
```

### Lưu ý khi deploy Vercel:

- App sẽ chạy dưới dạng serverless functions
- Có thể có cold start delay
- Timeout mặc định là 10s, đã set maxDuration 30s
- CORS đã được enable để frontend có thể gọi

## API Endpoints

### 1. Thiết lập URL đích

```http
POST /proxy/set-url
Content-Type: application/json

{
  "url": "https://api.example.com/data"
}
```

### 2. Lấy URL đích hiện tại

```http
GET /proxy/target-url
```

### 3. Thực hiện GET request

```http
GET /proxy/get
```

### 4. Thực hiện PATCH request

```http
PATCH /proxy/patch
Content-Type: application/json

{
  "field": "value"
}
```

## Cách sử dụng

1. **Thiết lập URL đích**: Sử dụng endpoint `POST /proxy/set-url` để thiết lập URL mà bạn muốn proxy đến
2. **Thực hiện GET**: Sử dụng `GET /proxy/get` để lấy dữ liệu từ URL đích
3. **Thực hiện PATCH**: Sử dụng `PATCH /proxy/patch` để cập nhật dữ liệu tại URL đích

## Ví dụ sử dụng với curl

```bash
# Thiết lập URL đích
curl -X POST http://localhost:3000/proxy/set-url \
  -H "Content-Type: application/json" \
  -d '{"url": "https://jsonplaceholder.typicode.com/posts/1"}'

# Lấy dữ liệu
curl http://localhost:3000/proxy/get

# Cập nhật dữ liệu
curl -X PATCH http://localhost:3000/proxy/patch \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title"}'
```

## Lưu ý

- URL đích phải được thiết lập trước khi sử dụng GET hoặc PATCH
- Server sẽ trả về lỗi nếu URL đích chưa được thiết lập
- Khi deploy Vercel, mỗi request sẽ tạo instance mới (serverless)
- Data không được lưu trữ giữa các requests (stateless)
