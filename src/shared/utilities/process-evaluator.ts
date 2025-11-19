// src/shared/utilities/process-evaluator.ts - VERSIÓN MEJORADA SIGNIFICATIVAMENTE
import { ProcessData } from "@/core/types/tracking";
import { Company } from "@/core/types/company";

export interface EvaluationCriteria {
  name: string;
  weight: number;
  score: number;
  description: string;
  matched: boolean;
}

export interface ProcessEvaluation {
  overallScore: number;
  compatibilityLevel: "Alta" | "Media" | "Baja";
  criteria: EvaluationCriteria[];
  strengths: string[];
  improvements: string[];
}

export class ProcessEvaluator {
  static evaluateProcess(
    processData: ProcessData,
    company: Company
  ): ProcessEvaluation {
    const criteria: EvaluationCriteria[] = [];

    // 1. Evaluación por UNSPSC (MEJORADO SIGNIFICATIVAMENTE)
    const unspscScore = this.evaluateUNSPSCompatibility(processData, company);
    criteria.push(unspscScore);

    // 2. Evaluación por ubicación geográfica (MEJORADO)
    const locationScore = this.evaluateLocationCompatibility(
      processData,
      company
    );
    criteria.push(locationScore);

    // 3. Evaluación por experiencia y capacidad (MEJORADO)
    const experienceScore = this.evaluateExperienceCompatibility(
      processData,
      company
    );
    criteria.push(experienceScore);

    // 4. Evaluación por tipo de contrato (MEJORADO)
    const contractTypeScore = this.evaluateContractTypeCompatibility(
      processData,
      company
    );
    criteria.push(contractTypeScore);

    // 5. Evaluación por capacidad financiera (MEJORADO)
    const budgetScore = this.evaluateBudgetCompatibility(processData, company);
    criteria.push(budgetScore);

    // 6. Evaluación por modalidad de contratación (MEJORADO)
    const modalityScore = this.evaluateModalityCompatibility(
      processData,
      company
    );
    criteria.push(modalityScore);

    // 7. NUEVO: Evaluación por valor vs capacidad
    const valueCapacityScore = this.evaluateValueCapacityCompatibility(
      processData,
      company
    );
    criteria.push(valueCapacityScore);

    // 8. NUEVO: Evaluación por especializaciones
    const specializationScore = this.evaluateSpecializationCompatibility(
      processData,
      company
    );
    criteria.push(specializationScore);

    // ✅ Cálculo del puntaje general mejorado
    const totalWeight = criteria.reduce(
      (sum, criterion) => sum + criterion.weight,
      0
    );
    const weightedScore = criteria.reduce((sum, criterion) => {
      return sum + criterion.score * criterion.weight;
    }, 0);

    const overallScore = Math.round(weightedScore / totalWeight);
    const finalScore = Math.min(Math.max(overallScore, 0), 100); // Asegurar entre 0-100

    // Determinar nivel de compatibilidad con rangos más estrictos
    const compatibilityLevel =
      finalScore >= 80 ? "Alta" : finalScore >= 45 ? "Media" : "Baja";

    // Identificar fortalezas y áreas de mejora
    const strengths = this.identifyStrengths(criteria);
    const improvements = this.identifyImprovements(criteria);

    return {
      overallScore: finalScore,
      compatibilityLevel,
      criteria,
      strengths,
      improvements,
    };
  }

  private static evaluateUNSPSCompatibility(
    processData: ProcessData,
    company: Company
  ): EvaluationCriteria {
    let score = 0;
    let matched = false;
    let description = "Sector no evaluado";

    if (company.unspscCodes && processData.unspsc) {
      const processCode = processData.unspsc.code;
      const companyCodes = company.unspscCodes;

      // Matching preciso por códigos UNSPSC
      const exactMatch = companyCodes.some(
        (companyCode) => companyCode === processCode
      );

      // Matching por familia (primeros 4 dígitos)
      const processFamily = processCode.substring(0, 4);
      const familyMatch = companyCodes.some(
        (companyCode) => companyCode.substring(0, 4) === processFamily
      );

      // Matching por clase (primeros 6 dígitos)
      const processClass = processCode.substring(0, 6);
      const classMatch = companyCodes.some(
        (companyCode) => companyCode.substring(0, 6) === processClass
      );

      if (exactMatch) {
        score = 100;
        matched = true;
        description = "Código UNSPSC exacto";
      } else if (classMatch) {
        score = 85;
        matched = true;
        description = "Misma clase UNSPSC";
      } else if (familyMatch) {
        score = 70;
        matched = true;
        description = "Misma familia UNSPSC";
      } else if (
        this.areRelatedSectors(
          processData.unspsc.description,
          company.sector || ""
        )
      ) {
        score = 50;
        matched = true;
        description = "Sectores relacionados";
      } else {
        score = 15;
        description = "Sector diferente";
      }
    } else if (company.sector && processData.unspsc) {
      // Fallback a matching por texto si no hay códigos UNSPSC
      score = this.evaluateSectorByText(
        processData.unspsc.description,
        company.sector
      );
      matched = score >= 50;
      description = score >= 50 ? "Sector relacionado" : "Sector diferente";
    }

    return {
      name: "Sector/UNSPSC",
      weight: 25,
      score,
      description,
      matched,
    };
  }

  private static evaluateSectorByText(
    processSector: string,
    companySector: string
  ): number {
    const processWords = processSector.toLowerCase().split(/\s+/);
    const companyWords = companySector.toLowerCase().split(/\s+/);

    const commonWords = processWords.filter(
      (word) =>
        word.length > 3 &&
        companyWords.some(
          (companyWord) =>
            companyWord.includes(word) || word.includes(companyWord)
        )
    );

    if (commonWords.length >= 2) return 80;
    if (commonWords.length >= 1) return 60;
    if (this.areRelatedSectors(processSector, companySector)) return 40;
    return 20;
  }

  private static evaluateLocationCompatibility(
    processData: ProcessData,
    company: Company
  ): EvaluationCriteria {
    let score = 20; // Puntuación base más baja
    let matched = false;
    let description = "Evaluación de ubicación";

    if (company.operatingRegions && company.operatingRegions.length > 0) {
      const processRegion = processData.region?.toLowerCase() || "";

      // Verificar si la empresa opera en la región del proceso
      const operatesInRegion = company.operatingRegions.some(
        (region) =>
          processRegion.includes(region.toLowerCase()) ||
          region.toLowerCase().includes(processRegion)
      );

      if (operatesInRegion) {
        score = 95;
        matched = true;
        description = "Opera en la región";
      } else if (
        this.areAdjacentRegions(processRegion, company.department || "")
      ) {
        score = 70;
        matched = true;
        description = "Región adyacente";
      } else {
        score = 30;
        description = "No opera en la región";
      }
    } else if (company.department && processData.region) {
      // Fallback a evaluación básica por departamento
      const processRegion = processData.region.toLowerCase();
      const companyDepartment = company.department.toLowerCase();

      if (
        processRegion.includes(companyDepartment) ||
        companyDepartment.includes(processRegion)
      ) {
        score = 90;
        matched = true;
        description = "Misma ubicación";
      } else if (this.areAdjacentRegions(processRegion, companyDepartment)) {
        score = 65;
        matched = true;
        description = "Región adyacente";
      } else {
        score = 25;
        description = "Diferente región";
      }
    }

    return {
      name: "Ubicación",
      weight: 15,
      score,
      description,
      matched,
    };
  }

  private static evaluateExperienceCompatibility(
    processData: ProcessData,
    company: Company
  ): EvaluationCriteria {
    let score = 10; // Puntuación base más baja
    let matched = false;
    let description = "Experiencia básica";

    const years = company.yearsOfExperience || 0;
    const previousContracts = company.previousContractsCount || 0;
    const employeeCount = company.employeeCount || 0;

    // Evaluación multidimensional
    let experienceScore = 0;
    let contractsScore = 0;
    let teamScore = 0;

    // Puntuación por años de experiencia
    if (years >= 10) experienceScore = 100;
    else if (years >= 7) experienceScore = 85;
    else if (years >= 5) experienceScore = 70;
    else if (years >= 3) experienceScore = 55;
    else if (years >= 1) experienceScore = 40;
    else experienceScore = 15;

    // Puntuación por contratos anteriores
    if (previousContracts >= 20) contractsScore = 100;
    else if (previousContracts >= 10) contractsScore = 80;
    else if (previousContracts >= 5) contractsScore = 60;
    else if (previousContracts >= 2) contractsScore = 40;
    else contractsScore = 20;

    // Puntuación por tamaño del equipo
    if (employeeCount >= 50) teamScore = 100;
    else if (employeeCount >= 20) teamScore = 80;
    else if (employeeCount >= 10) teamScore = 60;
    else if (employeeCount >= 5) teamScore = 40;
    else teamScore = 25;

    // Combinar puntuaciones
    score = Math.round(
      experienceScore * 0.4 + contractsScore * 0.4 + teamScore * 0.2
    );
    matched = score >= 50;

    if (score >= 80) description = "Experiencia sólida y comprobada";
    else if (score >= 60) description = "Experiencia adecuada";
    else if (score >= 40) description = "Experiencia básica";
    else description = "Experiencia limitada";

    return {
      name: "Experiencia y Capacidad",
      weight: 20,
      score,
      description,
      matched,
    };
  }

  private static evaluateContractTypeCompatibility(
    processData: ProcessData,
    company: Company
  ): EvaluationCriteria {
    let score = 30;
    let matched = false;
    let description = "Tipo de contrato evaluado";

    const processContractType = processData.contractType?.toLowerCase() || "";
    const companySpecializations = company.contractSpecializations || [];

    if (processContractType && companySpecializations.length > 0) {
      // Verificar especializaciones específicas
      const hasSpecialization = companySpecializations.some(
        (spec) =>
          processContractType.includes(spec.toLowerCase()) ||
          spec.toLowerCase().includes(processContractType)
      );

      if (hasSpecialization) {
        score = 95;
        matched = true;
        description = "Especializado en este tipo de contrato";
      } else {
        score = 35;
        description = "No especializado en este tipo de contrato";
      }
    } else {
      // Fallback a mapeo básico
      const contractSpecializations: Record<string, string[]> = {
        "prestación de servicios": [
          "consultoría",
          "servicios profesionales",
          "tecnología",
        ],
        obra: ["construcción", "ingeniería", "infraestructura"],
        suministros: ["comercio", "distribución", "manufactura"],
        compraventa: ["comercio", "retail", "distribución"],
      };

      const companySector = company.sector?.toLowerCase() || "";

      for (const [contractType, specializations] of Object.entries(
        contractSpecializations
      )) {
        if (processContractType.includes(contractType)) {
          const hasSpecialization = specializations.some((spec) =>
            companySector.includes(spec)
          );
          if (hasSpecialization) {
            score = 80;
            matched = true;
            description = `Relacionado con ${contractType}`;
            break;
          }
        }
      }
    }

    return {
      name: "Tipo de Contrato",
      weight: 10,
      score,
      description,
      matched,
    };
  }

  private static evaluateBudgetCompatibility(
    processData: ProcessData,
    company: Company
  ): EvaluationCriteria {
    let score = 30;
    let matched = false;
    let description = "Capacidad financiera básica";

    if (processData.basePrice) {
      const contractValue = processData.basePrice;
      const companyMaxValue = company.maxContractValue || 0;
      const financialCapacity = company.financialCapacity || 0;
      const annualRevenue = company.annualRevenue || 0;

      // Evaluación multifactorial
      let maxValueScore = 0;
      let capacityScore = 0;
      let revenueScore = 0;

      // Puntuación por valor máximo de contrato
      if (companyMaxValue > 0) {
        if (contractValue <= companyMaxValue * 0.5) maxValueScore = 100;
        else if (contractValue <= companyMaxValue * 0.8) maxValueScore = 80;
        else if (contractValue <= companyMaxValue) maxValueScore = 60;
        else maxValueScore = 20;
      }

      // Puntuación por capacidad financiera
      if (financialCapacity > 0) {
        if (contractValue <= financialCapacity * 0.3) capacityScore = 100;
        else if (contractValue <= financialCapacity * 0.6) capacityScore = 75;
        else if (contractValue <= financialCapacity) capacityScore = 50;
        else capacityScore = 20;
      }

      // Puntuación por ingresos anuales
      if (annualRevenue > 0) {
        if (contractValue <= annualRevenue * 0.1) revenueScore = 100;
        else if (contractValue <= annualRevenue * 0.2) revenueScore = 80;
        else if (contractValue <= annualRevenue * 0.3) revenueScore = 60;
        else revenueScore = 30;
      }

      // Combinar puntuaciones o usar evaluación básica
      if (companyMaxValue > 0 || financialCapacity > 0 || annualRevenue > 0) {
        const scores = [maxValueScore, capacityScore, revenueScore].filter(
          (s) => s > 0
        );
        score = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
        matched = score >= 60;
      } else {
        // Evaluación básica por documentación
        const hasFullFinancialDocs =
          company.documents?.financialDocument1Url &&
          company.documents?.financialDocument2Url;
        const hasBasicFinancialDocs = company.documents?.financialDocument1Url;

        if (contractValue > 500000000) {
          score = hasFullFinancialDocs ? 85 : hasBasicFinancialDocs ? 60 : 25;
        } else if (contractValue > 100000000) {
          score = hasFullFinancialDocs ? 90 : hasBasicFinancialDocs ? 70 : 40;
        } else {
          score = 75;
        }
        matched = score >= 60;
      }

      description = this.getBudgetDescription(score, contractValue);
    }

    return {
      name: "Capacidad Financiera",
      weight: 15,
      score,
      description,
      matched,
    };
  }

  private static evaluateModalityCompatibility(
    processData: ProcessData,
    company: Company
  ): EvaluationCriteria {
    let score = 50;
    let matched = false;
    let description = "Modalidad estándar";

    const processModality = processData.contractingMode?.toLowerCase() || "";
    const companyType = company.companyType?.toLowerCase() || "";

    // Mapeo mejorado de modalidades con tipos de empresa
    const modalityPreferences: Record<
      string,
      { types: string[]; score: number }
    > = {
      "licitación pública": {
        types: ["sas", "ltda", "s.a.", "sociedad anónima"],
        score: 90,
      },
      "contratación directa": {
        types: ["sas", "empresa unipersonal", "persona natural", "limitada"],
        score: 85,
      },
      "menor cuantía": {
        types: ["sas", "ltda", "microempresa", "pyme"],
        score: 80,
      },
      "régimen especial": {
        types: ["sas", "ltda", "empresa especializada"],
        score: 75,
      },
      "subasta inversa": {
        types: ["sas", "ltda", "sociedad anónima"],
        score: 70,
      },
    };

    if (processModality && companyType) {
      for (const [modality, preference] of Object.entries(
        modalityPreferences
      )) {
        if (processModality.includes(modality)) {
          const isPreferredType = preference.types.some((type) =>
            companyType.includes(type)
          );
          if (isPreferredType) {
            score = preference.score;
            matched = true;
            description = `Modalidad ${modality} compatible`;
            break;
          }
        }
      }
    }

    return {
      name: "Modalidad",
      weight: 5,
      score,
      description,
      matched,
    };
  }

  private static evaluateValueCapacityCompatibility(
    processData: ProcessData,
    company: Company
  ): EvaluationCriteria {
    let score = 50;
    let matched = false;
    let description = "Capacidad vs valor del contrato";

    if (processData.basePrice && company.annualRevenue) {
      const contractValue = processData.basePrice;
      const annualRevenue = company.annualRevenue;
      const ratio = contractValue / annualRevenue;

      if (ratio <= 0.05) {
        score = 95;
        matched = true;
        description = "Contrato pequeño respecto a ingresos";
      } else if (ratio <= 0.15) {
        score = 80;
        matched = true;
        description = "Contrato adecuado para ingresos";
      } else if (ratio <= 0.25) {
        score = 60;
        matched = true;
        description = "Contrato significativo respecto a ingresos";
      } else if (ratio <= 0.4) {
        score = 35;
        description = "Contrato grande respecto a ingresos";
      } else {
        score = 15;
        description = "Contrato muy grande respecto a ingresos";
      }
    }

    return {
      name: "Valor vs Capacidad",
      weight: 8,
      score,
      description,
      matched,
    };
  }

  private static evaluateSpecializationCompatibility(
    processData: ProcessData,
    company: Company
  ): EvaluationCriteria {
    let score = 40;
    let matched = false;
    let description = "Especialización básica";

    const processDescription = processData.description?.toLowerCase() || "";
    const processTitle = processData.title?.toLowerCase() || "";
    const companySector = company.sector?.toLowerCase() || "";

    if (processDescription || processTitle) {
      const processText = `${processTitle} ${processDescription}`;

      // Palabras clave por sector
      const sectorKeywords: Record<string, string[]> = {
        construcción: [
          "construcción",
          "obra",
          "edificación",
          "infraestructura",
          "civil",
          "ingeniería",
        ],
        tecnología: [
          "software",
          "tic",
          "sistemas",
          "digital",
          "tecnología",
          "informática",
          "desarrollo",
        ],
        consultoría: [
          "consultoría",
          "asesoría",
          "auditoría",
          "estudio",
          "análisis",
          "diagnóstico",
        ],
        servicios: [
          "mantenimiento",
          "operación",
          "servicio",
          "soporte",
          "limpieza",
          "vigilancia",
        ],
      };

      // Encontrar palabras clave relevantes
      let keywordMatches = 0;
      Object.entries(sectorKeywords).forEach(([sector, keywords]) => {
        if (companySector.includes(sector)) {
          keywords.forEach((keyword) => {
            if (processText.includes(keyword)) {
              keywordMatches++;
            }
          });
        }
      });

      if (keywordMatches >= 3) {
        score = 90;
        matched = true;
        description = "Alta especialización en el área";
      } else if (keywordMatches >= 2) {
        score = 70;
        matched = true;
        description = "Especialización media en el área";
      } else if (keywordMatches >= 1) {
        score = 55;
        matched = true;
        description = "Especialización básica en el área";
      } else {
        score = 30;
        description = "Baja especialización en el área";
      }
    }

    return {
      name: "Especialización",
      weight: 7,
      score,
      description,
      matched,
    };
  }

  private static getBudgetDescription(
    score: number,
    contractValue: number
  ): string {
    // Convertir a millones para una descripción más legible
    const valueInMillions = contractValue / 1000000;

    // Formatear el valor de manera más amigable
    let formattedValue: string;
    if (valueInMillions >= 1000) {
      formattedValue = `${(valueInMillions / 1000).toFixed(1)}B`; // Billones
    } else if (valueInMillions >= 1) {
      formattedValue = `${valueInMillions.toFixed(1)}M`; // Millones
    } else {
      formattedValue = `${contractValue.toLocaleString()}`; // Miles o menos
    }

    if (score >= 85) {
      return `Excelente capacidad para contrato de ${formattedValue}`;
    }
    if (score >= 70) {
      return `Buena capacidad para contrato de ${formattedValue}`;
    }
    if (score >= 55) {
      return `Capacidad adecuada para contrato de ${formattedValue}`;
    }
    if (score >= 40) {
      return `Capacidad limitada para contrato de ${formattedValue} - Considere asociarse`;
    }
    return `Capacidad insuficiente para contrato de ${formattedValue} - Requiere fortalecimiento financiero`;
  }
  // Métodos auxiliares existentes (mejorados)
  private static areRelatedSectors(
    processSector: string,
    companySector: string
  ): boolean {
    // Grupos de sectores relacionados expandidos
    const relatedGroups = [
      [
        "construcción",
        "ingeniería",
        "infraestructura",
        "arquitectura",
        "obra",
        "civil",
      ],
      [
        "tecnología",
        "software",
        "sistemas",
        "tic",
        "digital",
        "informática",
        "desarrollo",
      ],
      [
        "consultoría",
        "asesoría",
        "servicios profesionales",
        "auditoría",
        "consulting",
      ],
      [
        "mantenimiento",
        "operación",
        "servicios técnicos",
        "reparación",
        "soporte",
      ],
      ["educación", "capacitación", "formación", "entrenamiento", "académico"],
      [
        "salud",
        "médico",
        "hospitalario",
        "farmacéutico",
        "clinico",
        "medicina",
      ],
      ["comercio", "distribución", "venta", "retail", "mercadeo", "comercial"],
      ["transporte", "logística", "almacenamiento", "distribución", "flete"],
    ];

    const processLower = processSector.toLowerCase();
    const companyLower = companySector.toLowerCase();

    for (const group of relatedGroups) {
      const inProcess = group.some((term) => processLower.includes(term));
      const inCompany = group.some((term) => companyLower.includes(term));
      if (inProcess && inCompany) return true;
    }

    return false;
  }

  private static areAdjacentRegions(
    processRegion: string,
    companyDepartment: string
  ): boolean {
    // Mapeo expandido de regiones adyacentes
    const adjacentRegions: Record<string, string[]> = {
      bogotá: ["cundinamarca", "boyacá", "meta", "tolima"],
      cundinamarca: ["bogotá", "boyacá", "meta", "tolima", "caldas"],
      antioquia: ["caldas", "risaralda", "quindío", "chocó", "córdoba"],
      "valle del cauca": ["cauca", "risaralda", "quindío", "chocó", "tolima"],
      atlántico: ["bolívar", "magdalena", "cesar"],
      santander: ["norte de santander", "boyacá", "cesar"],
      nariño: ["cauca", "putumayo"],
      meta: ["cundinamarca", "boyacá", "casanare", "vichada"],
    };

    return Object.entries(adjacentRegions).some(([region, adjacents]) => {
      return (
        (processRegion.includes(region) &&
          adjacents.some((adj) => companyDepartment.includes(adj))) ||
        (companyDepartment.includes(region) &&
          adjacents.some((adj) => processRegion.includes(adj)))
      );
    });
  }

  private static identifyStrengths(criteria: EvaluationCriteria[]): string[] {
    const strengths: string[] = [];

    criteria.forEach((criterion) => {
      if (criterion.score >= 80) {
        strengths.push(`${criterion.name} (${criterion.score}%)`);
      }
    });

    return strengths.length > 0 ? strengths : ["Perfil básico compatible"];
  }

  private static identifyImprovements(
    criteria: EvaluationCriteria[]
  ): string[] {
    const improvements: string[] = [];

    criteria.forEach((criterion) => {
      if (criterion.score < 50) {
        improvements.push(`${criterion.name} (${criterion.score}%)`);
      }
    });

    return improvements.length > 0
      ? improvements
      : ["Mantener documentación actualizada"];
  }
}
