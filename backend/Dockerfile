
# Sử dụng môi trường Node.js
FROM node:18-alpine

# Thư mục làm việc trong container
WORKDIR /app

# Copy các file cấu hình và cài đặt thư viện
COPY package*.json ./
RUN npm install

# Copy toàn bộ code vào container
COPY . .

# Mở cổng 5000
EXPOSE 5000

# Lệnh chạy server
CMD ["node", "server.js"]