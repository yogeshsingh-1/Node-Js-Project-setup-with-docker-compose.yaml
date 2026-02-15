<!-- Project structure -->
project-root/
│
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── index.js
│
└── frontend/
    ├── Dockerfile


<!-- In my docker-compose.yml -->
mai 
backend :
 ka build host folder ke backend path se utha rha hu

 backend folder ki "Dockerfile" mai
 EK workdir : /app bnaya  (ye container ke andar bnagea)
 COPY . .
 aur ushe host ki . se copy kiya cotainer ki . per copy(/app) kar diya
    host ki . se matlab hai ki mai jaha se build bna rha hu wah se copy karo,
    build mai "docker-compose.yaml"  mai maine likha hai ki 
    build : ./backend
    se bne.
    yhi kaam for
    same for frontend



frontend :
 ka build host folder ke frontend path se utha rha hu