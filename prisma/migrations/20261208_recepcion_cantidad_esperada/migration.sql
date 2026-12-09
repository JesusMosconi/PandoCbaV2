ALTER TABLE "LineaIngreso" ADD COLUMN "cantidadEsperada" INTEGER;

UPDATE "LineaIngreso" SET "cantidadEsperada" = "cantidad";

ALTER TABLE "LineaIngreso" ALTER COLUMN "cantidadEsperada" SET NOT NULL;

ALTER TABLE "LineaIngreso" DROP CONSTRAINT "LineaIngreso_cantidad_check";
ALTER TABLE "LineaIngreso" ADD CONSTRAINT "LineaIngreso_cantidad_check" CHECK ("cantidad" >= 0);
ALTER TABLE "LineaIngreso" ADD CONSTRAINT "LineaIngreso_cantidadEsperada_check" CHECK ("cantidadEsperada" >= 0);
