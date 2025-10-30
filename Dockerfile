# --- Build stage ---
FROM node:18-alpine AS build

WORKDIR /app

# Install dependencies
COPY package.json package-lock.json* ./
RUN npm ci

# Copy rest of the code
COPY . .

ARG VITE_API_URL
ENV VITE_API_URL=${VITE_API_URL}

# Validate that API URL is provided
RUN if [ -z "$VITE_API_URL" ]; then \
echo "Error: VITE_API_URL build argument is required" >&2 && exit 1; \
fi

ARG VITE_SESSION_API_URL
ENV VITE_SESSION_API_URL=${VITE_SESSION_API_URL}

RUN if [ -z "$VITE_SESSION_API_URL" ]; then \
echo "Error: VITE_SESSION_API_URL build argument is required" >&2 && exit 1; \
fi

# ARG VITE_API_PASS
# ENV VITE_API_PASS=${VITE_API_PASS}

# RUN if [ -z "$VITE_API_PASS" ]; then \
#   echo "Error: VITE_API_PASS build argument is required" >&2 && exit 1; \
  # fi

# Build the Vite app
RUN npm run build

# --- Production stage ---
FROM nginx:stable-alpine

# Remove default config
RUN rm /etc/nginx/conf.d/default.conf

# # Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built files from Vite
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
