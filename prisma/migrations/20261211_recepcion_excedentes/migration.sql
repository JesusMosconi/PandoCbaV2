ALTER TABLE "LineaIngreso" ADD COLUMN "cantidadLlegada" INTEGER;

UPDATE "LineaIngreso"
SET "cantidadLlegada" = "cantidad" + "cantidadFallada";

ALTER TABLE "LineaIngreso" ALTER COLUMN "cantidadLlegada" SET NOT NULL;
ALTER TABLE "LineaIngreso" ALTER COLUMN "cantidadLlegada" SET DEFAULT 0;

ALTER TABLE "LineaIngreso" ADD CONSTRAINT "LineaIngreso_cantidadLlegada_check"
  CHECK ("cantidadLlegada" >= "cantidad" + "cantidadFallada");
