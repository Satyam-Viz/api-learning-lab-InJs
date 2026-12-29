# API handling with JavaScript

# About
This Repository Contain all the infromation and content regarding API generation, integration and basic commands of APP

# Concepts Convered
- Introduction to API's


# Theory
- An API(Application Programming Interface) a set of rules and protocols that allows different software applications to communicate and share data with each other
```mermaid
flowchart LR
    Client[Client] <--> API[API]
    API <--> Server[Server]
```
- **REST Api** Representational State Transfer Application Programming Interface a standardized way for two software applications—typically a client (like a web browser or mobile app) and a server—to communicate and exchange data over the internet using standard web protocols like **HTTP**
- **HTTPS** (Hypertext Transfer Protocol Secure) is the encrypted, standard version of **HTTP** (Hypertext Transfer Protocol) used to load websites and send data between your browser and a server.
      Since, HTTPs has a prior Sercurity option in it is mostly used nowdays in our webservers thus including the process secure.
- **Request and Response**
  **Request**(Client -> Server) - A request asks the server to perform a specific action.
  Contains the HTTP Method (e.g., GET to fetch data, POST to submit data, PUT/PATCH to update, DELETE to remove), the Path/URL (e.g., /index.html), and the HTTP Version (e.g., HTTP/2).
  **Reponse**(Server -> Client) - A response delivers the result of the request.
  Contains the HTTP Version, a 3-digit Status Code, and a short status text (e.g., HTTP/2 200 OK).
-**JSON Format** - Javascript Object Notations
    A lightweight, text-based data format used to send structured data inside the Body of HTTP requests and responses.
    {
      "username": "dev_user",
      "email": "user@example.com",
      "roles": ["editor", "viewer"],
      "isActive": true
    }
    This format always works in Key:Value pairs
