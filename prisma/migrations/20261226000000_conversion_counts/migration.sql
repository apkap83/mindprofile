CREATE TABLE "ConversionCount" (
  "day" DATE NOT NULL,
  "locale" TEXT NOT NULL,
  "category" TEXT NOT NULL,
  "stage" TEXT NOT NULL,
  "total" INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY ("day", "locale", "category", "stage")
);
