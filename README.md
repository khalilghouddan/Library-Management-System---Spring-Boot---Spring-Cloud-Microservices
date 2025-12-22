# 📚 Library Management System (Microservices)

Welcome to the **Library Management System**, a robust and scalable microservices-based application built with **Spring Boot**, **Spring Cloud**, **Angular**, and **Apache Kafka**. This project demonstrates a modern distributed architecture for managing books, clients, and loans.


---

## 📸 Screenshots & Diagrams

### 🏗️ Architecture & Design
| Technical Architecture | Class Diagram |
| :---: | :---: |
| ![Architecture](<New folder/35.png>) | ![Classes](<New folder/33.png>) |

| Sequence Diagram (Loan Creation) | Use Case Diagram |
| :---: | :---: |
| ![Sequence](<New folder/34.png>) | ![Use Case](<New folder/30.png>) |

### 🖥️ User Interface (Frontend)
| Dashboard | Book Management |
| :---: | :---: |
| ![Dashboard](<New folder/65.png>) | ![Books](<New folder/41.png>) |

| Client Management | Loan Tracking |
| :---: | :---: |
| ![Clients](<New folder/66.png>) | ![Loans](<New folder/67.png>) |

### 📊 Project Planning & Analysis
| Word Cloud | Topic Growth |
| :---: | :---: |
| ![Word Cloud](<New folder/61.png>) | ![Topic Growth](<New folder/60.png>) |

| Koha (Existing Solution) | Spring Bookstore Demo |
| :---: | :---: |
| ![Koha](<New folder/28.png>) | ![Demo](<New folder/27.png>) |


## 🚀 Architecture Overview

The system is composed of several independent microservices that communicate with each other.

| Service Name | Port | Description |
| :--- | :--- | :--- |
| **Eureka Server** | `8761` | Service Discovery Server (Netflix Eureka). All services register here. |
| **Config Service** | `8888` | Centralized Configuration Server. Serves configuration from `config-repo`. |
| **Gateway Service** | `8080` | API Gateway (Spring Cloud Gateway). The single entry point for all client requests. |
| **Book Service** | `8081` | Manages Book inventory (ADD, UPDATE, SEARCH, DELETE). |
| **Client Service** | `8082` | Manages Client records. |
| **Loan Service** | `8083` | Manages Loans (Emprunts), tracks returns and availability. |
| **Frontend** | `4200` | User Interface built with Angular 17+ and TailwindCSS. |

---

## 🛠️ Technology Stack

- **Backend**: Java 17, Spring Boot 3.x
- **Microservices**: Spring Cloud (Eureka, Config, Gateway, OpenFeign)
- **Messaging**: Apache Kafka & Zookeeper (Event-driven architecture)
- **Frontend**: Angular 17, TypeScript, TailwindCSS
- **Database**: PostgreSQL / H2
- **Build Tool**: Maven

---

## ⚙️ Configuration Management (Spring Cloud Config)

We use a **Centralized Configuration** pattern. Instead of `application.properties` inside each service, configurations are stored in the `config-repo` directory.

### How it works:
1.  **Config Service** acts as the server. It points to the `config-repo` folder.
2.  **Microservices** (Book, Client, etc.) connect to `localhost:8888` on startup to fetch their configuration.
3.  Each service has a specific file in `config-repo` (e.g., `gestion-book-services.yml`).

**Location:**
- Configuration Server: `config_service`
- Configuration Files: `config-repo/*.yml`

---

## 📡 Service Discovery (Eureka)

We use **Netflix Eureka** for Service Discovery.
- **Eureka Server** (`eureka_server`) runs a registry.
- Every service is annotated with `@EnableDiscoveryClient`.
- When a service starts, it registers its IP and Port with Eureka.
- The **Gateway** consults Eureka to find the location of services (e.g., `lb://GESTION-BOOK-SERVICES`) instead of hardcoding URLs.

**Access Eureka Dashboard:** [http://localhost:8761](http://localhost:8761)

---

## 📨 Event Driven Architecture (Apache Kafka)

We utilize **Apache Kafka** for asynchronous communication and messaging between services.

### Infrastructure (Docker)
Kafka and Zookeeper are containerized using Docker Compose.

**File:** `docker-compose.yml`
```yaml
services:
  zookeeper:
    image: confluentinc/cp-zookeeper:latest
    ports:
      - "2181:2181"
  kafka:
    image: confluentinc/cp-kafka:latest
    ports:
      - "9092:9092"
    depends_on:
      - zookeeper
```

### Usage
- **Zookeeper**: Manages the Kafka cluster state.
- **Kafka**: Acts as the message broker.
- Services can produce events (e.g., "BookBorrowed") and consume them to update states across the system without direct coupling.

**To Start Kafka:**
```bash
docker-compose up -d
```

---

## 🌐 API Gateway

The **Gateway Service** acts as a reverse proxy. It routes external requests to the appropriate microservice.

**Routing Rules (`gateway-service.yml`):**
- `/gestion-book-services/**` -> `Book Service`
- `/gestion-client-service/**` -> `Client Service`
- `/gestion-emprinte-service/**` -> `Loan Service`

It also handles **CORS** (Cross-Origin Resource Sharing) to allow the Angular Frontend (`localhost:4200`) to communicate with the Backend.

---

## 🖥️ Frontend (Angular)

The frontend is a Single Page Application (SPA) built with Angular.

### Key Features:
- **Search & Filtering**: Real-time search by ID, Name, or Title. Filters for "Returned/Not Returned" loans and "Available" books.
- **Dynamic Forms**: Reusable "Add/Edit" forms that pre-fill data.
- **Responsive Design**: Styled with TailwindCSS.

**To Run:**
```bash
cd frontend
npm install
ng serve
```

---

## ▶️ How to Run the Project

### 1. Start Infrastructure
Start the database (if local) and Kafka containers.
```bash
docker-compose up -d
```

### 2. Start Microservices (Order Matters!)
1.  **Config Service** (Must be first, provides config)
2.  **Eureka Server** (Must be second, provides discovery)
3.  **Gateway Service** (Provides routing)
4.  **Book Service**
5.  **Client Service**
6.  **Loan Service**

### 3. Start Frontend
```bash
cd frontend
ng serve
```

### 4. Access Application
Open your browser and navigate to: **http://localhost:4200**

---

- **Eureka**: Check `http://localhost:8761` to see all services registered.
- **Gateway**: try `http://localhost:8080/gestion-book-services/api/books`.



| Gantt Chart |
| :---: |
| ![Gantt](<New folder/26.png>) |
