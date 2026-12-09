ALTER TABLE "Ingreso" ADD COLUMN "fechaEsperada" DATE;

UPDATE "Ingreso" SET "fechaEsperada" = "fechaRecepcion";

ALTER TABLE "Ingreso" ALTER COLUMN "fechaEsperada" SET NOT NULL;
ALTER TABLE "Ingreso" ALTER COLUMN "fechaRecepcion" DROP NOT NULL;
ALTER TABLE "Ingreso" ADD CONSTRAINT "Ingreso_confirmado_recepcion_check"
  CHECK ("estado" <> 'confirmado' OR "fechaRecepcion" IS NOT NULL);
