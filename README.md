# Scalable Microservices

A scalable microservices architecture project developed during the Rocketseat Microservices Course. This project demonstrates modern practices for building distributed systems using TypeScript, RabbitMQ, Docker, and AWS infrastructure.

## 🏗️ Architecture Overview

This project implements an event-driven microservices architecture with the following components:

- **app-orders**: Manages order creation and processing
- **app-invoices**: Handles invoice generation based on order events
- **contracts**: Shared message contracts between services
- **api-gateway**: Kong API Gateway for routing and load balancing
- **broker**: RabbitMQ message broker for asynchronous communication
- **infra**: Infrastructure as Code using Pulumi for AWS deployment

## 📋 Features

- ✅ Event-driven architecture using RabbitMQ
- ✅ API Gateway with Kong
- ✅ Distributed tracing with Jaeger and OpenTelemetry
- ✅ Database per service pattern with PostgreSQL
- ✅ Infrastructure as Code with Pulumi
- ✅ Dockerized microservices
- ✅ Type-safe message contracts
- ✅ Database migrations with Drizzle ORM

## 🛠️ Tech Stack

### Core Technologies

- **Runtime**: Node.js 24 with native TypeScript support
- **Framework**: Fastify
- **Message Broker**: RabbitMQ
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **API Gateway**: Kong
- **Observability**: Jaeger, OpenTelemetry
- **IaC**: Pulumi (AWS)
- **Container**: Docker & Docker Compose

### Key Libraries

- `fastify` - High-performance web framework
- `zod` - TypeScript-first schema validation
- `amqplib` - RabbitMQ client
- `drizzle-orm` - TypeScript ORM
- `@opentelemetry/*` - Distributed tracing

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 24
- [Docker](https://www.docker.com/) & Docker Compose
- [Pulumi CLI](https://www.pulumi.com/docs/get-started/install/) (for infrastructure deployment)
- AWS credentials (for production deployment)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd microservicos-escalaveis
```

2. Install dependencies for each service:

```bash
# Orders service
cd app-orders
npm install

# Invoices service
cd ../app-invoices
npm install

# Infrastructure
cd ../infra
npm install
```

3. Start the infrastructure services (RabbitMQ, Jaeger, Kong):

```bash
docker-compose up -d
```

4. Set up environment variables:

Create `.env` files in each service directory:

**app-orders/.env**:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/orders
```

**app-invoices/.env**:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/invoices
```

5. Run database migrations:

```bash
# Orders service
cd app-orders
npm run db:migrate

# Invoices service
cd ../app-invoices
npm run db:migrate
```

6. Start the microservices:

```bash
# Terminal 1 - Orders service
cd app-orders
npm run dev

# Terminal 2 - Invoices service
cd app-invoices
npm run dev
```

## 📡 API Endpoints

### Orders Service (Port 3333)

#### Create Order

```http
POST /orders
Content-Type: application/json

{
  "amount": 100.50
}
```

#### Health Check

```http
GET /health
```

### API Gateway (Port 8000)

Access services through Kong:

```http
http://localhost:8000/orders
```

## 🔍 Observability

### RabbitMQ Management

- URL: http://localhost:15672
- Default credentials: `guest` / `guest`

### Jaeger UI

- URL: http://localhost:16686
- View distributed traces and service dependencies

### Kong Admin API

- URL: http://localhost:8001
- Admin UI: http://localhost:8002

## 📦 Service Communication

Services communicate asynchronously using RabbitMQ:

1. **app-orders** publishes `OrderCreated` events
2. **app-invoices** subscribes to `OrderCreated` events
3. Shared contracts in `/contracts` ensure type safety

```typescript
// Example message contract
export interface OrderCreatedMessage {
  orderId: string;
  amount: number;
  customer: {
    id: string;
  };
}
```

## 🗄️ Database Schema

Each service has its own database:

### Orders Service

- `orders` - Order records
- `customers` - Customer information

### Invoices Service

- `invoices` - Invoice records
- `customers` - Customer information (denormalized)

## ☁️ AWS Deployment

The project includes Pulumi infrastructure code for AWS deployment:

```bash
cd infra
pulumi login
pulumi up
```

This provisions:

- ECS Cluster
- Container Registry (ECR)
- Load Balancer
- RabbitMQ service
- Application services

## 🐳 Docker

### Build Services

```bash
# Orders service
cd app-orders
docker build -t app-orders .

# Invoices service
cd app-invoices
docker build -t app-invoices .
```

### Run with Docker Compose

```bash
docker-compose up
```

## 📁 Project Structure

```
.
├── app-orders/          # Orders microservice
│   ├── src/
│   │   ├── broker/      # RabbitMQ integration
│   │   ├── db/          # Database schema & migrations
│   │   └── http/        # HTTP server
│   └── Dockerfile
├── app-invoices/        # Invoices microservice
│   ├── src/
│   │   ├── broker/      # RabbitMQ integration
│   │   ├── db/          # Database schema & migrations
│   │   └── http/        # HTTP server
│   └── Dockerfile
├── contracts/           # Shared message contracts
│   └── messages/
├── docker/              # Docker configurations
│   └── kong/            # Kong gateway setup
├── infra/               # Pulumi IaC
│   └── src/
└── docker-compose.yml   # Local development setup
```

## 🔧 Development

### Running Tests

```bash
npm test
```

### Database Migrations

Create a new migration:

```bash
npx drizzle-kit generate
```

Apply migrations:

```bash
npx drizzle-kit migrate
```

### TypeScript Type Checking

The project uses Node.js native TypeScript support with `--experimental-strip-types` flag, so no build step is required.

## 📚 Learning Resources

This project was developed as part of the [Rocketseat](https://www.rocketseat.com.br/) Microservices Course, covering:

- Microservices architecture patterns
- Event-driven design
- Service mesh and API gateways
- Distributed tracing and observability
- Infrastructure as Code
- Container orchestration

## 📝 License

ISC

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 👨‍💻 Author

Developed during Rocketseat Microservices Course

---

**Happy coding! 🚀**
