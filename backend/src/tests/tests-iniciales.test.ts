import { validateCandidateData } from '../application/validator';
import { addCandidate } from '../application/services/candidateService';
import { Candidate } from '../domain/models/Candidate';
import { Education } from '../domain/models/Education';
import { WorkExperience } from '../domain/models/WorkExperience';
import { Resume } from '../domain/models/Resume';

// Mock de los modelos para evitar interacción real con la base de datos
jest.mock('../domain/models/Candidate');
jest.mock('../domain/models/Education');
jest.mock('../domain/models/WorkExperience');
jest.mock('../domain/models/Resume');

// ============================================================================
// FAMILIA 1: TESTS DE VALIDACIÓN DE DATOS DEL FORMULARIO
// ============================================================================
describe('Validación de datos del candidato (validateCandidateData)', () => {

  // Datos válidos base para reutilizar en los tests
  const validCandidateData = {
    firstName: 'Juan',
    lastName: 'García',
    email: 'juan.garcia@example.com',
    phone: '612345678',
    address: 'Calle Mayor 1, Madrid'
  };

  describe('Validación de nombre (firstName y lastName)', () => {

    it('debería aceptar nombres válidos con letras y espacios', () => {
      const data = { ...validCandidateData };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería aceptar nombres con caracteres españoles (ñ, acentos)', () => {
      const data = {
        ...validCandidateData,
        firstName: 'María José',
        lastName: 'Muñoz Pérez'
      };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería rechazar firstName vacío', () => {
      const data = { ...validCandidateData, firstName: '' };
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('debería rechazar lastName vacío', () => {
      const data = { ...validCandidateData, lastName: '' };
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('debería rechazar nombres con menos de 2 caracteres', () => {
      const data = { ...validCandidateData, firstName: 'A' };
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('debería rechazar nombres con más de 100 caracteres', () => {
      const data = { ...validCandidateData, firstName: 'A'.repeat(101) };
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('debería rechazar nombres con números', () => {
      const data = { ...validCandidateData, firstName: 'Juan123' };
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('debería rechazar nombres con caracteres especiales', () => {
      const data = { ...validCandidateData, firstName: 'Juan@García' };
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });
  });

  describe('Validación de email', () => {

    it('debería aceptar email válido', () => {
      const data = { ...validCandidateData, email: 'test@example.com' };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería aceptar email con subdominios', () => {
      const data = { ...validCandidateData, email: 'user@mail.company.com' };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería rechazar email vacío', () => {
      const data = { ...validCandidateData, email: '' };
      expect(() => validateCandidateData(data)).toThrow('Invalid email');
    });

    it('debería rechazar email sin @', () => {
      const data = { ...validCandidateData, email: 'testexample.com' };
      expect(() => validateCandidateData(data)).toThrow('Invalid email');
    });

    it('debería rechazar email sin dominio', () => {
      const data = { ...validCandidateData, email: 'test@' };
      expect(() => validateCandidateData(data)).toThrow('Invalid email');
    });

    it('debería rechazar email sin extensión de dominio válida', () => {
      const data = { ...validCandidateData, email: 'test@example' };
      expect(() => validateCandidateData(data)).toThrow('Invalid email');
    });
  });

  describe('Validación de teléfono', () => {

    it('debería aceptar teléfono móvil válido (empieza por 6)', () => {
      const data = { ...validCandidateData, phone: '612345678' };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería aceptar teléfono móvil válido (empieza por 7)', () => {
      const data = { ...validCandidateData, phone: '712345678' };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería aceptar teléfono fijo válido (empieza por 9)', () => {
      const data = { ...validCandidateData, phone: '912345678' };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería aceptar candidato sin teléfono (campo opcional)', () => {
      const data = { ...validCandidateData };
      delete (data as any).phone;
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería rechazar teléfono con menos de 9 dígitos', () => {
      const data = { ...validCandidateData, phone: '61234567' };
      expect(() => validateCandidateData(data)).toThrow('Invalid phone');
    });

    it('debería rechazar teléfono con más de 9 dígitos', () => {
      const data = { ...validCandidateData, phone: '6123456789' };
      expect(() => validateCandidateData(data)).toThrow('Invalid phone');
    });

    it('debería rechazar teléfono que empieza por número inválido', () => {
      const data = { ...validCandidateData, phone: '512345678' };
      expect(() => validateCandidateData(data)).toThrow('Invalid phone');
    });

    it('debería rechazar teléfono con letras', () => {
      const data = { ...validCandidateData, phone: '61234567a' };
      expect(() => validateCandidateData(data)).toThrow('Invalid phone');
    });
  });

  describe('Validación de dirección', () => {

    it('debería aceptar dirección válida', () => {
      const data = { ...validCandidateData, address: 'Calle Mayor 1, Madrid' };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería aceptar candidato sin dirección (campo opcional)', () => {
      const data = { ...validCandidateData };
      delete (data as any).address;
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería rechazar dirección con más de 100 caracteres', () => {
      const data = { ...validCandidateData, address: 'A'.repeat(101) };
      expect(() => validateCandidateData(data)).toThrow('Invalid address');
    });
  });

  describe('Validación de educación', () => {

    const validEducation = {
      institution: 'Universidad Complutense',
      title: 'Ingeniería Informática',
      startDate: '2015-09-01',
      endDate: '2019-06-30'
    };

    it('debería aceptar educación válida', () => {
      const data = { ...validCandidateData, educations: [validEducation] };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería aceptar educación sin fecha de fin (en curso)', () => {
      const education = { ...validEducation };
      delete (education as any).endDate;
      const data = { ...validCandidateData, educations: [education] };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería rechazar educación sin institución', () => {
      const education = { ...validEducation, institution: '' };
      const data = { ...validCandidateData, educations: [education] };
      expect(() => validateCandidateData(data)).toThrow('Invalid institution');
    });

    it('debería rechazar educación sin título', () => {
      const education = { ...validEducation, title: '' };
      const data = { ...validCandidateData, educations: [education] };
      expect(() => validateCandidateData(data)).toThrow('Invalid title');
    });

    it('debería rechazar educación con fecha de inicio inválida', () => {
      const education = { ...validEducation, startDate: '2015/09/01' };
      const data = { ...validCandidateData, educations: [education] };
      expect(() => validateCandidateData(data)).toThrow('Invalid date');
    });

    it('debería rechazar educación con fecha de fin inválida', () => {
      const education = { ...validEducation, endDate: 'invalid-date' };
      const data = { ...validCandidateData, educations: [education] };
      expect(() => validateCandidateData(data)).toThrow('Invalid end date');
    });
  });

  describe('Validación de experiencia laboral', () => {

    const validExperience = {
      company: 'Tech Company',
      position: 'Software Developer',
      description: 'Desarrollo de aplicaciones web',
      startDate: '2019-07-01',
      endDate: '2022-12-31'
    };

    it('debería aceptar experiencia laboral válida', () => {
      const data = { ...validCandidateData, workExperiences: [validExperience] };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería aceptar experiencia sin descripción', () => {
      const experience = { ...validExperience };
      delete (experience as any).description;
      const data = { ...validCandidateData, workExperiences: [experience] };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería rechazar experiencia sin empresa', () => {
      const experience = { ...validExperience, company: '' };
      const data = { ...validCandidateData, workExperiences: [experience] };
      expect(() => validateCandidateData(data)).toThrow('Invalid company');
    });

    it('debería rechazar experiencia sin posición', () => {
      const experience = { ...validExperience, position: '' };
      const data = { ...validCandidateData, workExperiences: [experience] };
      expect(() => validateCandidateData(data)).toThrow('Invalid position');
    });

    it('debería rechazar experiencia con descripción mayor a 200 caracteres', () => {
      const experience = { ...validExperience, description: 'A'.repeat(201) };
      const data = { ...validCandidateData, workExperiences: [experience] };
      expect(() => validateCandidateData(data)).toThrow('Invalid description');
    });
  });

  describe('Validación de CV', () => {

    it('debería aceptar CV válido', () => {
      const data = {
        ...validCandidateData,
        cv: { filePath: 'uploads/cv.pdf', fileType: 'application/pdf' }
      };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería aceptar candidato sin CV', () => {
      const data = { ...validCandidateData };
      expect(() => validateCandidateData(data)).not.toThrow();
    });

    it('debería rechazar CV sin filePath', () => {
      const data = {
        ...validCandidateData,
        cv: { fileType: 'application/pdf' }
      };
      expect(() => validateCandidateData(data)).toThrow('Invalid CV data');
    });

    it('debería rechazar CV sin fileType', () => {
      const data = {
        ...validCandidateData,
        cv: { filePath: 'uploads/cv.pdf' }
      };
      expect(() => validateCandidateData(data)).toThrow('Invalid CV data');
    });
  });

  describe('Validación en modo edición', () => {

    it('debería omitir validaciones cuando se proporciona id (modo edición)', () => {
      const data = { id: 1 }; // Solo id, sin otros campos obligatorios
      expect(() => validateCandidateData(data)).not.toThrow();
    });
  });
});

// ============================================================================
// FAMILIA 2: TESTS DE GUARDADO EN BASE DE DATOS (CON MOCKS)
// ============================================================================
describe('Guardado de candidatos en base de datos (addCandidate)', () => {

  // Datos válidos base
  const validCandidateData = {
    firstName: 'Juan',
    lastName: 'García',
    email: 'juan.garcia@example.com',
    phone: '612345678',
    address: 'Calle Mayor 1, Madrid'
  };

  // Limpiar mocks antes de cada test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Guardado exitoso de candidato', () => {

    it('debería guardar un candidato con datos básicos correctamente', async () => {
      const mockSavedCandidate = { id: 1, ...validCandidateData };

      // Configurar el mock del modelo Candidate
      (Candidate as any).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: []
      }));

      const result = await addCandidate(validCandidateData);

      expect(result).toEqual(mockSavedCandidate);
      expect(Candidate).toHaveBeenCalledWith(validCandidateData);
    });

    it('debería guardar candidato con educaciones', async () => {
      const candidateWithEducation = {
        ...validCandidateData,
        educations: [{
          institution: 'Universidad Complutense',
          title: 'Ingeniería Informática',
          startDate: '2015-09-01',
          endDate: '2019-06-30'
        }]
      };

      const mockSavedCandidate = { id: 1, ...validCandidateData };
      const mockEducation = { save: jest.fn().mockResolvedValue({ id: 1 }) };

      (Candidate as any).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: []
      }));

      (Education as any).mockImplementation(() => mockEducation);

      const result = await addCandidate(candidateWithEducation);

      expect(result).toEqual(mockSavedCandidate);
      expect(Education).toHaveBeenCalled();
      expect(mockEducation.save).toHaveBeenCalled();
    });

    it('debería guardar candidato con experiencias laborales', async () => {
      const candidateWithExperience = {
        ...validCandidateData,
        workExperiences: [{
          company: 'Tech Company',
          position: 'Software Developer',
          startDate: '2019-07-01',
          endDate: '2022-12-31'
        }]
      };

      const mockSavedCandidate = { id: 1, ...validCandidateData };
      const mockExperience = { save: jest.fn().mockResolvedValue({ id: 1 }) };

      (Candidate as any).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: []
      }));

      (WorkExperience as any).mockImplementation(() => mockExperience);

      const result = await addCandidate(candidateWithExperience);

      expect(result).toEqual(mockSavedCandidate);
      expect(WorkExperience).toHaveBeenCalled();
      expect(mockExperience.save).toHaveBeenCalled();
    });

    it('debería guardar candidato con CV', async () => {
      const candidateWithCV = {
        ...validCandidateData,
        cv: { filePath: 'uploads/cv.pdf', fileType: 'application/pdf' }
      };

      const mockSavedCandidate = { id: 1, ...validCandidateData };
      const mockResume = { save: jest.fn().mockResolvedValue({ id: 1 }) };

      (Candidate as any).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: []
      }));

      (Resume as any).mockImplementation(() => mockResume);

      const result = await addCandidate(candidateWithCV);

      expect(result).toEqual(mockSavedCandidate);
      expect(Resume).toHaveBeenCalled();
      expect(mockResume.save).toHaveBeenCalled();
    });

    it('debería guardar candidato completo con educación, experiencia y CV', async () => {
      const completeCandidate = {
        ...validCandidateData,
        educations: [{
          institution: 'Universidad Complutense',
          title: 'Ingeniería Informática',
          startDate: '2015-09-01',
          endDate: '2019-06-30'
        }],
        workExperiences: [{
          company: 'Tech Company',
          position: 'Software Developer',
          startDate: '2019-07-01'
        }],
        cv: { filePath: 'uploads/cv.pdf', fileType: 'application/pdf' }
      };

      const mockSavedCandidate = { id: 1, ...validCandidateData };

      (Candidate as any).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: []
      }));

      (Education as any).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue({ id: 1 })
      }));

      (WorkExperience as any).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue({ id: 1 })
      }));

      (Resume as any).mockImplementation(() => ({
        save: jest.fn().mockResolvedValue({ id: 1 })
      }));

      const result = await addCandidate(completeCandidate);

      expect(result).toEqual(mockSavedCandidate);
      expect(Candidate).toHaveBeenCalled();
      expect(Education).toHaveBeenCalled();
      expect(WorkExperience).toHaveBeenCalled();
      expect(Resume).toHaveBeenCalled();
    });
  });

  describe('Manejo de errores en el guardado', () => {

    it('debería lanzar error cuando el email ya existe (P2002)', async () => {
      const duplicateError = { code: 'P2002' };

      (Candidate as any).mockImplementation(() => ({
        save: jest.fn().mockRejectedValue(duplicateError),
        education: [],
        workExperience: [],
        resumes: []
      }));

      await expect(addCandidate(validCandidateData))
        .rejects
        .toThrow('The email already exists in the database');
    });

    it('debería propagar errores de validación', async () => {
      const invalidData = { ...validCandidateData, email: 'invalid-email' };

      await expect(addCandidate(invalidData))
        .rejects
        .toThrow('Invalid email');
    });

    it('debería propagar otros errores de base de datos', async () => {
      const dbError = new Error('Database connection error');

      (Candidate as any).mockImplementation(() => ({
        save: jest.fn().mockRejectedValue(dbError),
        education: [],
        workExperience: [],
        resumes: []
      }));

      await expect(addCandidate(validCandidateData))
        .rejects
        .toThrow('Database connection error');
    });
  });
});
