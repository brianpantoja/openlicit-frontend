// src/shared/utilities/process-evaluator.ts - VERSIÓN MEJORADA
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
  compatibilityLevel: 'Alta' | 'Media' | 'Baja';
  criteria: EvaluationCriteria[];
  strengths: string[];
  improvements: string[];
}

export class ProcessEvaluator {
  static evaluateProcess(processData: ProcessData, company: Company): ProcessEvaluation {
    const criteria: EvaluationCriteria[] = [];
    
    // 1. Evaluación por sector/UNSPSC (MEJORADO)
    const sectorScore = this.evaluateSectorCompatibility(processData, company);
    criteria.push(sectorScore);
    
    // 2. Evaluación por ubicación geográfica (MEJORADO)
    const locationScore = this.evaluateLocationCompatibility(processData, company);
    criteria.push(locationScore);
    
    // 3. Evaluación por años de experiencia (MEJORADO)
    const experienceScore = this.evaluateExperienceCompatibility(processData, company);
    criteria.push(experienceScore);
    
    // 4. Evaluación por tipo de contrato (NUEVO)
    const contractTypeScore = this.evaluateContractTypeCompatibility(processData, company);
    criteria.push(contractTypeScore);
    
    // 5. Evaluación por valor del contrato (MEJORADO)
    const budgetScore = this.evaluateBudgetCompatibility(processData, company);
    criteria.push(budgetScore);

    // 6. Evaluación por modalidad de contratación (NUEVO)
    const modalityScore = this.evaluateModalityCompatibility(processData, company);
    criteria.push(modalityScore);

    // ✅ CORREGIDO: Cálculo del puntaje general
    const totalWeight = criteria.reduce((sum, criterion) => sum + criterion.weight, 0);
    const weightedScore = criteria.reduce((sum, criterion) => {
      return sum + (criterion.score * criterion.weight);
    }, 0);
    
    const overallScore = Math.round(weightedScore / totalWeight);
    const finalScore = Math.min(overallScore, 100);

    // Determinar nivel de compatibilidad
    const compatibilityLevel = finalScore >= 75 ? 'Alta' : 
                              finalScore >= 50 ? 'Media' : 'Baja';

    // Identificar fortalezas y áreas de mejora
    const strengths = this.identifyStrengths(criteria);
    const improvements = this.identifyImprovements(criteria);

    return {
      overallScore: finalScore,
      compatibilityLevel,
      criteria,
      strengths,
      improvements
    };
  }

  private static evaluateSectorCompatibility(processData: ProcessData, company: Company): EvaluationCriteria {
    let score = 0;
    let matched = false;
    let description = 'Sector no evaluado';

    if (company.sector && processData.unspsc) {
      const processSector = processData.unspsc.description.toLowerCase();
      const companySector = company.sector.toLowerCase();
      
      // Matching más inteligente
      const processWords = processSector.split(/\s+/);
      const companyWords = companySector.split(/\s+/);
      
      const commonWords = processWords.filter(word => 
        companyWords.some(companyWord => 
          companyWord.includes(word) || word.includes(companyWord)
        )
      );

      if (commonWords.length >= 2) {
        score = 100;
        matched = true;
        description = 'Sector altamente compatible';
      } else if (commonWords.length >= 1) {
        score = 70;
        matched = true;
        description = 'Sector relacionado';
      } else if (this.areRelatedSectors(processSector, companySector)) {
        score = 50;
        matched = true;
        description = 'Sector complementario';
      } else {
        score = 20;
        description = 'Sector diferente';
      }
    }

    return {
      name: 'Sector/Área',
      weight: 25,
      score,
      description,
      matched
    };
  }

  private static evaluateLocationCompatibility(processData: ProcessData, company: Company): EvaluationCriteria {
    let score = 30; // Puntuación base por poder movilizarse
    let matched = false;
    let description = 'Evaluación de ubicación';

    if (company.department && processData.region) {
      const processRegion = processData.region.toLowerCase();
      const companyDepartment = company.department.toLowerCase();
      const companyMunicipality = company.municipality?.toLowerCase() || '';
      
      // Matching más preciso
      if (processRegion.includes(companyDepartment) || 
          companyDepartment.includes(processRegion) ||
          processRegion.includes(companyMunicipality) ||
          companyMunicipality.includes(processRegion)) {
        score = 100;
        matched = true;
        description = 'Misma ubicación';
      } else if (this.areAdjacentRegions(processRegion, companyDepartment)) {
        score = 80;
        matched = true;
        description = 'Región adyacente';
      } else if (processRegion.includes('nacional') || companyDepartment.includes('nacional')) {
        score = 60;
        matched = true;
        description = 'Alcance nacional';
      } else {
        score = 40;
        description = 'Diferente región';
      }
    }

    return {
      name: 'Ubicación',
      weight: 20,
      score,
      description,
      matched
    };
  }

  private static evaluateExperienceCompatibility(processData: ProcessData, company: Company): EvaluationCriteria {
    let score = 30; // Puntuación base
    let matched = false;
    let description = 'Experiencia básica';

    if (company.yearsOfExperience) {
      const years = company.yearsOfExperience;
      const basePrice = processData.basePrice || 0;
      
      // Evaluación basada en el valor del contrato
      if (basePrice > 1000000000 && years >= 5) { // Contratos grandes
        score = 100;
        matched = true;
        description = `+${years} años - Capacidad para contratos grandes`;
      } else if (basePrice > 100000000 && years >= 3) { // Contratos medianos
        score = 80;
        matched = true;
        description = `${years} años - Experiencia adecuada`;
      } else if (years >= 2) { // Contratos pequeños
        score = 60;
        matched = true;
        description = `${years} años - Experiencia suficiente`;
      } else if (years >= 1) {
        score = 40;
        matched = true;
        description = `${years} año - Experiencia inicial`;
      }
    }

    return {
      name: 'Experiencia',
      weight: 20,
      score,
      description,
      matched
    };
  }

  private static evaluateContractTypeCompatibility(processData: ProcessData, company: Company): EvaluationCriteria {
    let score = 50;
    let matched = false;
    let description = 'Tipo de contrato evaluado';

    // Mapeo de tipos de contrato con especialidades de empresa
    const contractSpecializations: Record<string, string[]> = {
      'prestación de servicios': ['consultoría', 'servicios profesionales', 'tecnología'],
      'obra': ['construcción', 'ingeniería', 'infraestructura'],
      'suministros': ['comercio', 'distribución', 'manufactura'],
      'compraventa': ['comercio', 'retail', 'distribución']
    };

    const processContractType = processData.contractingMode?.toLowerCase() || '';
    const companySector = company.sector?.toLowerCase() || '';

    if (processContractType && companySector) {
      for (const [contractType, specializations] of Object.entries(contractSpecializations)) {
        if (processContractType.includes(contractType)) {
          const hasSpecialization = specializations.some(spec => 
            companySector.includes(spec)
          );
          if (hasSpecialization) {
            score = 90;
            matched = true;
            description = `Especializado en ${contractType}`;
            break;
          }
        }
      }
    }

    return {
      name: 'Tipo de Contrato',
      weight: 15,
      score,
      description,
      matched
    };
  }

  private static evaluateBudgetCompatibility(processData: ProcessData, company: Company): EvaluationCriteria {
    let score = 50;
    let matched = false;
    let description = 'Capacidad financiera básica';

    if (processData.basePrice) {
      const contractValue = processData.basePrice;
      
      // Evaluación basada en documentación financiera
      const hasFullFinancialDocs = company.documents?.financialDocument1Url && 
                                  company.documents?.financialDocument2Url;
      const hasBasicFinancialDocs = company.documents?.financialDocument1Url;

      if (contractValue > 500000000) { // Contratos grandes
        if (hasFullFinancialDocs) {
          score = 100;
          matched = true;
          description = 'Capacidad comprobada para contratos grandes';
        } else if (hasBasicFinancialDocs) {
          score = 70;
          matched = true;
          description = 'Capacidad básica para contratos grandes';
        } else {
          score = 30;
          description = 'Documentación insuficiente para contrato grande';
        }
      } else if (contractValue > 100000000) { // Contratos medianos
        if (hasFullFinancialDocs || hasBasicFinancialDocs) {
          score = 85;
          matched = true;
          description = 'Capacidad adecuada para contrato mediano';
        } else {
          score = 40;
          description = 'Documentación recomendada para contrato mediano';
        }
      } else { // Contratos pequeños
        score = 70;
        matched = true;
        description = 'Capacidad suficiente para contrato pequeño';
      }
    }

    return {
      name: 'Capacidad Financiera',
      weight: 15,
      score,
      description,
      matched
    };
  }

  private static evaluateModalityCompatibility(processData: ProcessData, company: Company): EvaluationCriteria {
    let score = 60;
    let matched = false;
    let description = 'Modalidad estándar';

    const processModality = processData.contractingMode?.toLowerCase() || '';
    const companyType = company.companyType?.toLowerCase() || '';

    // Mapeo de modalidades con tipos de empresa
    const modalityPreferences: Record<string, string[]> = {
      'licitación pública': ['sas', 'ltda', 's.a.'],
      'contratación directa': ['sas', 'empresa unipersonal', 'persona natural'],
      'menor cuantía': ['sas', 'ltda', 'microempresa'],
      'régimen especial': ['sas', 'ltda', 'empresa especializada']
    };

    if (processModality && companyType) {
      for (const [modality, companyTypes] of Object.entries(modalityPreferences)) {
        if (processModality.includes(modality)) {
          const isPreferredType = companyTypes.some(type => 
            companyType.includes(type)
          );
          if (isPreferredType) {
            score = 85;
            matched = true;
            description = `Modalidad ${modality} compatible`;
            break;
          }
        }
      }
    }

    return {
      name: 'Modalidad',
      weight: 5,
      score,
      description,
      matched
    };
  }

  private static areRelatedSectors(processSector: string, companySector: string): boolean {
    // Grupos de sectores relacionados expandidos
    const relatedGroups = [
      ['construcción', 'ingeniería', 'infraestructura', 'arquitectura', 'obra'],
      ['tecnología', 'software', 'sistemas', 'tic', 'digital', 'informática'],
      ['consultoría', 'asesoría', 'servicios profesionales', 'auditoría'],
      ['mantenimiento', 'operación', 'servicios técnicos', 'reparación'],
      ['educación', 'capacitación', 'formación', 'entrenamiento'],
      ['salud', 'médico', 'hospitalario', 'farmacéutico'],
      ['comercio', 'distribución', 'venta', 'retail'],
      ['transporte', 'logística', 'almacenamiento', 'distribución']
    ];

    for (const group of relatedGroups) {
      const inProcess = group.some(term => processSector.includes(term));
      const inCompany = group.some(term => companySector.includes(term));
      if (inProcess && inCompany) return true;
    }

    return false;
  }

  private static areAdjacentRegions(processRegion: string, companyDepartment: string): boolean {
    // Mapeo expandido de regiones adyacentes
    const adjacentRegions: Record<string, string[]> = {
      'bogotá': ['cundinamarca', 'boyacá', 'meta', 'tolima'],
      'cundinamarca': ['bogotá', 'boyacá', 'meta', 'tolima', 'caldas'],
      'antioquia': ['caldas', 'risaralda', 'quindío', 'chocó', 'córdoba'],
      'valle del cauca': ['cauca', 'risaralda', 'quindío', 'chocó', 'tolima'],
      'atlántico': ['bolívar', 'magdalena', 'cesar'],
      'santander': ['norte de santander', 'boyacá', 'cesar'],
      'nariño': ['cauca', 'putumayo'],
      'meta': ['cundinamarca', 'boyacá', 'casanare', 'vichada']
    };

    return Object.entries(adjacentRegions).some(([region, adjacents]) => {
      return (processRegion.includes(region) && adjacents.some(adj => companyDepartment.includes(adj))) ||
             (companyDepartment.includes(region) && adjacents.some(adj => processRegion.includes(adj)));
    });
  }

  private static identifyStrengths(criteria: EvaluationCriteria[]): string[] {
    const strengths: string[] = [];
    
    criteria.forEach(criterion => {
      if (criterion.score >= 80) {
        strengths.push(criterion.name);
      }
    });

    return strengths.length > 0 ? strengths : ['Perfil básico compatible'];
  }

  private static identifyImprovements(criteria: EvaluationCriteria[]): string[] {
    const improvements: string[] = [];
    
    criteria.forEach(criterion => {
      if (criterion.score < 60) {
        improvements.push(`${criterion.name} (${criterion.score}%)`);
      }
    });

    return improvements.length > 0 ? improvements : ['Mantener documentación actualizada'];
  }
}
