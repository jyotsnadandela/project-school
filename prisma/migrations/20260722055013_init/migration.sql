-- CreateTable
CREATE TABLE "School" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "country" TEXT NOT NULL DEFAULT 'India',
    "feeRange" TEXT NOT NULL,
    "minAnnualFee" INTEGER,
    "maxAnnualFee" INTEGER,
    "hasPlayground" BOOLEAN NOT NULL DEFAULT true,
    "playgroundRating" INTEGER,
    "facilitiesSummary" TEXT,
    "sourceUrls" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "School_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SearchQuery" (
    "id" SERIAL NOT NULL,
    "queryText" TEXT NOT NULL,
    "minFee" INTEGER,
    "maxFee" INTEGER,
    "mustHavePlayground" BOOLEAN NOT NULL DEFAULT true,
    "city" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SearchQuery_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "School_city_idx" ON "School"("city");

-- CreateIndex
CREATE INDEX "School_minAnnualFee_idx" ON "School"("minAnnualFee");

-- CreateIndex
CREATE INDEX "School_hasPlayground_idx" ON "School"("hasPlayground");
