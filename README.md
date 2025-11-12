# Framez: Connect & Share Your World

Framez is a dynamic mobile application built with React Native (Expo) and TypeScript, designed to foster a vibrant community where users can share their moments through engaging posts. It features secure user authentication, seamless post creation with image uploads, and personalized content feeds, all powered by Convex for real-time backend functionality.

## Overview

Framez is a mobile social sharing application developed using React Native (Expo) and TypeScript. It integrates Convex as its backend-as-a-service for managing user authentication, post data, and secure image storage.

## Features

- **User Authentication**: Secure user registration and login utilizing email and password.
- **Post Creation**: Users can create and publish posts including captions, descriptions, and image uploads.
- **Dynamic Feed**: View a chronological feed of all posts from the community.
- **Personal Profile**: Users can see their own uploaded posts on their profile.
- **Image Uploads**: Integrated image selection and secure storage via Convex.
- **Responsive UI**: Optimized for a smooth experience across various mobile devices.

## Getting Started

To get Framez up and running on your local machine, follow these step-by-step instructions.

### Installation

Before you begin, ensure you have Node.js (version 18 or higher) and npm (or Yarn) installed.

- **Clone the Repository**:

  ```bash
  git clone https://github.com/lexizuchenna/hng-frontend-4.git
  cd hng-frontend-4
  ```

- **Install Dependencies**:

  ```bash
  npm install
  # or
  yarn install
  ```

- **Convex Setup**:
  Framez uses Convex as its backend. You need to set up a Convex project and link it.
  1.  **Install Convex CLI**:
      ```bash
      npm install convex
      ```
  2.  **Login to Convex**:
      ```bash
      convex login
      ```
  3.  **Link your project**: In the root of your project, run:
      ```bash
      convex dev # Follow the prompts to create or link an existing project
      ```
  4.  **Deploy Schema and Functions**:
      Ensure your Convex schema and functions are deployed to your Convex project.
      ```bash
      convex deploy
      ```
  5.  **Environment Variables**:
      Create a `.env.local` file in the project root (if it doesn't exist) and add your Convex deployment URL:
      ```local
      EXPO_PUBLIC_CONVEX_URL=https://your-convex-deployment-url.convex.cloud
      ```
      You can find `your-convex-deployment-url` from your Convex dashboard or `convex dev` output.

### Usage

Once the installation and setup are complete, you can run the application.

- **Start the Expo Development Server**:

  ```bash
  npm start
  # or
  yarn start
  ```

  This will open the Expo developer tools in your browser. You can then scan the QR code with the Expo Go app on your phone, or run it on an Android emulator or iOS simulator.

- **Application Flow**:
  1.  **Onboarding**: The initial screen allows users to navigate to registration or login.
  2.  **Registration**: New users can create an account by providing their name, email, and password.
  3.  **Login**: Existing users can sign in with their credentials.
  4.  **Feed**: After logging in, users land on the main feed, displaying posts from all users.
  5.  **Create Post**: Navigate to the "Create Post" screen to upload an image, add a caption, and an optional description.
  6.  **Profile**: View your personal profile, including your details and all posts you've created.

## Framez API

### Overview

The Framez API provides core functionalities for user management and post interactions. It is built using Convex functions, offering a robust and scalable backend for the mobile application. All data persistence is handled by Convex's integrated database.

### Features

- **User Authentication**: Mutations for secure user registration and login, including password hashing with `bcryptjs`.
- **Post Management**: Mutations to create new posts and queries to retrieve posts globally or specific to a user.
- **Image Storage**: Mutations and queries for generating secure upload URLs and retrieving public image URLs from Convex Storage.

### Getting Started

### Installation

Refer to the main "Installation" section above for setting up the entire project, including Convex CLI and linking your project.

### Environment Variables

The following environment variable is required for the application to communicate with the Convex backend:

- `EXPO_PUBLIC_CONVEX_URL`: The URL of your Convex deployment.
  - **Example**: `https://kjuyu-bigtf-334.convex.cloud`

## API Documentation

Framez utilizes Convex functions, which are directly invoked via the Convex client SDK rather than traditional REST API endpoints. The "Base URL" is implicitly managed by the `EXPO_PUBLIC_CONVEX_URL` environment variable.

### Base URL

The base for all API calls is managed by the Convex client, configured with `EXPO_PUBLIC_CONVEX_URL`. Functions are invoked directly through the `api` object imported from `convex/_generated/api`.

### Endpoints

#### `mutation api.users.createUser`

**Description**: Registers a new user with the provided name, email, and hashed password.
**Request**:

```json
{
  "name": "string",
  "email": "string",
  "password": "string"
}
```

**Response**:

```json
"ConvexId<\"users\">"
```

- **Example**: `"7w427p5v8f"` (The unique ID of the newly created user document in Convex)

**Errors**:

- `Error`: "User with this email already exists" (409 Conflict - conceptually)

#### `mutation api.users.loginUser`

**Description**: Authenticates a user with their email and password.
**Request**:

```json
{
  "email": "string",
  "password": "string"
}
```

**Response**:

```json
{
  "_id": "ConvexId<\"users\">",
  "_creationTime": 1718918400000,
  "name": "string",
  "email": "string",
  "password": "hashed_password_string",
  "created_at": "ISO_8601_string"
}
```

- **Example**:
  ```json
  {
    "_id": "7w427p5v8f",
    "_creationTime": 1718918400000,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "$2a$10$abcdefghijklmnopqrstuvwxyz...",
    "created_at": "2024-06-20T10:00:00.000Z"
  }
  ```

**Errors**:

- `Error`: "User not found, check email address" (404 Not Found - conceptually)
- `Error`: "Invalid password" (401 Unauthorized - conceptually)

#### `mutation api.posts.createPost`

**Description**: Creates a new post for a specified user, including an image URL, caption, and optional description.
**Request**:

```json
{
  "user": {
    "id": "ConvexId<\"users\">",
    "name": "string"
  },
  "image_url": "string",
  "caption": "string",
  "description": "string (optional)"
}
```

**Response**:

```json
"ConvexId<\"posts\">"
```

- **Example**: `"8x318q6w9g"` (The unique ID of the newly created post document in Convex)

**Errors**:

- `Error`: "User not found" (404 Not Found - conceptually, if `user.id` does not correspond to an existing user)

#### `query api.posts.fetchPosts`

**Description**: Retrieves all posts, ordered by creation time in descending order.
**Request**: (No arguments)

**Response**:

```json
[
  {
    "_id": "ConvexId<\"posts\">",
    "_creationTime": 1718918400000,
    "user": {
      "id": "ConvexId<\"users\">",
      "name": "string"
    },
    "image_url": "string",
    "caption": "string",
    "description": "string",
    "created_at": "ISO_8601_string"
  }
]
```

- **Example**:
  ```json
  [
    {
      "_id": "8x318q6w9g",
      "_creationTime": 1718918400000,
      "user": {
        "id": "7w427p5v8f",
        "name": "John Doe"
      },
      "image_url": "https://convex.cloud/storage/image1.jpg",
      "caption": "My first post!",
      "description": "This is an exciting moment.",
      "created_at": "2024-06-20T10:00:00.000Z"
    }
  ]
  ```

#### `query api.posts.fetchPostsByUser`

**Description**: Retrieves all posts created by a specific user, ordered by creation time in descending order.
**Request**:

```json
{
  "userId": "ConvexId<\"users\">"
}
```

**Response**: (Same structure as `fetchPosts` array, but filtered by the `userId`)

- **Example**:
  ```json
  [
    {
      "_id": "8x318q6w9g",
      "_creationTime": 1718918400000,
      "user": {
        "id": "7w427p5v8f",
        "name": "John Doe"
      },
      "image_url": "https://convex.cloud/storage/image1.jpg",
      "caption": "My first post!",
      "description": "This is an exciting moment.",
      "created_at": "2024-06-20T10:00:00.000Z"
    }
  ]
  ```

**Errors**: (None explicitly defined in code)

#### `mutation api.storage.generateUploadUrl`

**Description**: Generates a pre-signed URL for direct file upload to Convex Storage.
**Request**: (No arguments)

**Response**:

```json
"string"
```

- **Example**: `"https://storage.convex.cloud/upload/..."` (A temporary URL to which a file can be directly POSTed)

**Errors**: (Convex internal errors related to storage might occur, but not explicitly defined in application code)

#### `query api.storage.getImageUrl`

**Description**: Retrieves the public URL for an image stored in Convex Storage using its `storageId`.
**Request**:

```json
{
  "storageId": "ConvexId<\"_storage\">"
}
```

**Response**:

```json
"string"
```

- **Example**: `"https://convex.cloud/api/storage/v1/get/storage_id_string"` (The public URL for the stored image)

**Errors**: (Convex internal errors related to storage might occur, but not explicitly defined in application code)

#### `mutation api.storage.getImageUrlFromId`

**Description**: Similar to `getImageUrl`, but callable as a mutation, retrieving the public URL for an image stored in Convex Storage using its `storageId`.
**Request**:

```json
{
  "storageId": "ConvexId<\"_storage\">"
}
```

**Response**:

```json
"string"
```

- **Example**: `"https://convex.cloud/api/storage/v1/get/storage_id_string"` (The public URL for the stored image)

**Errors**: (Convex internal errors related to storage might occur, but not explicitly defined in application code)

## Technologies Used

| Technology            | Description                                      | Link                                                                        |
| :-------------------- | :----------------------------------------------- | :-------------------------------------------------------------------------- |
| **TypeScript**        | Superset of JavaScript that adds static typing.  | [TypeScript](https://www.typescriptlang.org/)                               |
| **React Native**      | Framework for building native mobile apps.       | [React Native](https://reactnative.dev/)                                    |
| **Expo**              | Platform for universal React applications.       | [Expo](https://expo.dev/)                                                   |
| **Convex**            | Real-time backend-as-a-service for data & logic. | [Convex](https://www.convex.dev/)                                           |
| **React Navigation**  | Routing and navigation for React Native apps.    | [React Navigation](https://reactnavigation.org/)                            |
| **Expo Image Picker** | Image and video picker for Expo.                 | [Expo Image Picker](https://docs.expo.dev/versions/latest/sdk/imagepicker/) |
| **Expo SecureStore**  | Secure key/value storage for sensitive data.     | [Expo SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/)  |
| **Bcrypt.js**         | Library for hashing passwords.                   | [Bcrypt.js](https://github.com/dcodeIO/bcrypt.js)                           |
| **Date-fns**          | Modern JavaScript date utility library.          | [Date-fns](https://date-fns.org/)                                           |

## Author Info

👋 **Alexander Ukwueze**

A passionate Software Engineer dedicated to crafting robust and scalable applications.

- LinkedIn: [lexizuchenna](https://www.linkedin.com/in/lexizuchenna/)
- Twitter: [@lexiz_tech](https://twitter.com/lexiz_tech)
- Portfolio: [lexiz.is-a.dev](https://lexiz.is-a.dev)

---

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-1B1F23?style=flat&logo=expo&logoColor=white)](https://expo.dev/)
[![Convex](https://img.shields.io/badge/Convex-050519?style=flat&logo=convex&logoColor=white)](https://www.convex.dev/)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)
