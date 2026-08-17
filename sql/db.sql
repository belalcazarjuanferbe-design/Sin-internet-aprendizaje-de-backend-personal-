create database db_servitech;
use db_servitech;

create table usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre varchar(50) not null,
    correo varchar(100) not null,
    contrasena varchar(200) not null,
    fecha_registro timestamp default CURRENT_TIMESTAMP
);

select * from usuario;