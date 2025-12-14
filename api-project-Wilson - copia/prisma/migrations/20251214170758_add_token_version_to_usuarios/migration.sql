-- CreateTable
CREATE TABLE `departamentos` (
    `id_departamento` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,

    PRIMARY KEY (`id_departamento`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `municipios` (
    `id_municipio` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,
    `departamento_id` INTEGER NOT NULL,

    INDEX `municipios_departamento_id_idx`(`departamento_id`),
    PRIMARY KEY (`id_municipio`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `personas` (
    `id_persona` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,
    `telefono` VARCHAR(50) NOT NULL,
    `direccion` VARCHAR(50) NOT NULL,
    `correo` VARCHAR(50) NOT NULL,
    `genero` ENUM('Masculino', 'Femenino', 'Otro') NOT NULL,
    `municipio_id` INTEGER NOT NULL,
    `cargo` ENUM('Instructor', 'Otro') NOT NULL,
    `estado` ENUM('Activo', 'Inactivo') NOT NULL,

    INDEX `personas_municipio_id_idx`(`municipio_id`),
    PRIMARY KEY (`id_persona`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `usuarios` (
    `tokenVersion` INTEGER NOT NULL DEFAULT 1,
    `id_usuario` INTEGER NOT NULL AUTO_INCREMENT,
    `persona_id` INTEGER NOT NULL,
    `aplicativo_id` INTEGER NOT NULL,

    UNIQUE INDEX `usuarios_persona_id_key`(`persona_id`),
    INDEX `usuarios_aplicativo_id_idx`(`aplicativo_id`),
    PRIMARY KEY (`id_usuario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `accesos` (
    `id_acceso` INTEGER NOT NULL AUTO_INCREMENT,
    `token` VARCHAR(200) NOT NULL,
    `usuario_id` INTEGER NOT NULL,
    `fecha_ingreso` DATE NOT NULL,
    `fecha_salida` DATE NULL,
    `estado` ENUM('Activo', 'Inactivo') NOT NULL,

    INDEX `accesos_usuario_id_idx`(`usuario_id`),
    PRIMARY KEY (`id_acceso`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Aplicativos` (
    `id_aplicativo` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,

    PRIMARY KEY (`id_aplicativo`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `roles` (
    `id_rol` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(20) NOT NULL,
    `aplicativo_id` INTEGER NOT NULL,

    INDEX `roles_aplicativo_id_idx`(`aplicativo_id`),
    PRIMARY KEY (`id_rol`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `credenciales` (
    `id_credencial` INTEGER NOT NULL AUTO_INCREMENT,
    `login` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `rol_id` INTEGER NOT NULL,
    `usuario_id` INTEGER NOT NULL,

    INDEX `credenciales_rol_id_idx`(`rol_id`),
    INDEX `credenciales_usuario_id_idx`(`usuario_id`),
    PRIMARY KEY (`id_credencial`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Modulos` (
    `id_modulo` INTEGER NOT NULL AUTO_INCREMENT,
    `aplicativo_id` INTEGER NOT NULL,
    `nombre` VARCHAR(50) NOT NULL,

    INDEX `Modulos_aplicativo_id_idx`(`aplicativo_id`),
    PRIMARY KEY (`id_modulo`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Servicios` (
    `id_servicio` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,
    `url` VARCHAR(100) NOT NULL,
    `modulo_id` INTEGER NOT NULL,

    INDEX `Servicios_modulo_id_idx`(`modulo_id`),
    PRIMARY KEY (`id_servicio`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `permisos` (
    `id_permiso` INTEGER NOT NULL AUTO_INCREMENT,
    `usuario_id` INTEGER NOT NULL,
    `rol_id` INTEGER NOT NULL,
    `servicio_id` INTEGER NOT NULL,

    INDEX `permisos_usuario_id_idx`(`usuario_id`),
    INDEX `permisos_rol_id_idx`(`rol_id`),
    INDEX `permisos_servicio_id_idx`(`servicio_id`),
    PRIMARY KEY (`id_permiso`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `centro_formacion` (
    `id_centro` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,

    PRIMARY KEY (`id_centro`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `sedes` (
    `id_sede` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,
    `centro_formacion_id` INTEGER NOT NULL,

    INDEX `sedes_centro_formacion_id_idx`(`centro_formacion_id`),
    PRIMARY KEY (`id_sede`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ambientes` (
    `id_ambiente` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,
    `municipio_id` INTEGER NOT NULL,
    `sede_id` INTEGER NOT NULL,

    INDEX `ambientes_municipio_id_idx`(`municipio_id`),
    INDEX `ambientes_sede_id_idx`(`sede_id`),
    PRIMARY KEY (`id_ambiente`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `areas` (
    `id_area` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,
    `sede_id` INTEGER NOT NULL,

    INDEX `areas_sede_id_idx`(`sede_id`),
    PRIMARY KEY (`id_area`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `programas` (
    `id_programa` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(50) NOT NULL,
    `tipo` ENUM('Tecnico', 'Tecnologo', 'Curso', 'Diplomado') NOT NULL,

    PRIMARY KEY (`id_programa`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cursos` (
    `id_curso` INTEGER NOT NULL AUTO_INCREMENT,
    `codigo` INTEGER NOT NULL,
    `fecha_inicio` DATE NOT NULL,
    `fecha_fin` DATE NOT NULL,
    `fin_lectiva` DATE NOT NULL,
    `area_id` INTEGER NOT NULL,
    `programa_id` INTEGER NOT NULL,
    `lider` INTEGER NOT NULL,

    INDEX `cursos_area_id_idx`(`area_id`),
    INDEX `cursos_programa_id_idx`(`programa_id`),
    PRIMARY KEY (`id_curso`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `matriculas` (
    `id_matricula` INTEGER NOT NULL AUTO_INCREMENT,
    `persona_id` INTEGER NOT NULL,
    `curso_id` INTEGER NOT NULL,

    INDEX `matriculas_persona_id_idx`(`persona_id`),
    INDEX `matriculas_curso_id_idx`(`curso_id`),
    PRIMARY KEY (`id_matricula`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `municipios` ADD CONSTRAINT `municipios_departamento_id_fkey` FOREIGN KEY (`departamento_id`) REFERENCES `departamentos`(`id_departamento`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usuarios` ADD CONSTRAINT `usuarios_persona_id_fkey` FOREIGN KEY (`persona_id`) REFERENCES `personas`(`id_persona`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `usuarios` ADD CONSTRAINT `usuarios_aplicativo_id_fkey` FOREIGN KEY (`aplicativo_id`) REFERENCES `Aplicativos`(`id_aplicativo`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `accesos` ADD CONSTRAINT `accesos_usuario_id_fkey` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id_usuario`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `roles` ADD CONSTRAINT `roles_aplicativo_id_fkey` FOREIGN KEY (`aplicativo_id`) REFERENCES `Aplicativos`(`id_aplicativo`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `credenciales` ADD CONSTRAINT `credenciales_rol_id_fkey` FOREIGN KEY (`rol_id`) REFERENCES `roles`(`id_rol`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `credenciales` ADD CONSTRAINT `credenciales_usuario_id_fkey` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id_usuario`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Modulos` ADD CONSTRAINT `Modulos_aplicativo_id_fkey` FOREIGN KEY (`aplicativo_id`) REFERENCES `Aplicativos`(`id_aplicativo`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Servicios` ADD CONSTRAINT `Servicios_modulo_id_fkey` FOREIGN KEY (`modulo_id`) REFERENCES `Modulos`(`id_modulo`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `permisos` ADD CONSTRAINT `permisos_usuario_id_fkey` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios`(`id_usuario`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `permisos` ADD CONSTRAINT `permisos_rol_id_fkey` FOREIGN KEY (`rol_id`) REFERENCES `roles`(`id_rol`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `permisos` ADD CONSTRAINT `permisos_servicio_id_fkey` FOREIGN KEY (`servicio_id`) REFERENCES `Servicios`(`id_servicio`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `sedes` ADD CONSTRAINT `sedes_centro_formacion_id_fkey` FOREIGN KEY (`centro_formacion_id`) REFERENCES `centro_formacion`(`id_centro`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ambientes` ADD CONSTRAINT `ambientes_municipio_id_fkey` FOREIGN KEY (`municipio_id`) REFERENCES `municipios`(`id_municipio`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ambientes` ADD CONSTRAINT `ambientes_sede_id_fkey` FOREIGN KEY (`sede_id`) REFERENCES `sedes`(`id_sede`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `areas` ADD CONSTRAINT `areas_sede_id_fkey` FOREIGN KEY (`sede_id`) REFERENCES `sedes`(`id_sede`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cursos` ADD CONSTRAINT `cursos_area_id_fkey` FOREIGN KEY (`area_id`) REFERENCES `areas`(`id_area`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `cursos` ADD CONSTRAINT `cursos_programa_id_fkey` FOREIGN KEY (`programa_id`) REFERENCES `programas`(`id_programa`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `matriculas` ADD CONSTRAINT `matriculas_persona_id_fkey` FOREIGN KEY (`persona_id`) REFERENCES `personas`(`id_persona`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `matriculas` ADD CONSTRAINT `matriculas_curso_id_fkey` FOREIGN KEY (`curso_id`) REFERENCES `cursos`(`id_curso`) ON DELETE RESTRICT ON UPDATE CASCADE;
