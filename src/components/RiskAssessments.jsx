import { useEffect, useMemo, useState } from 'react';
import { exportToCSV, exportToPDF } from '../utils/exportData';
import './RiskAssessments.css';

const STORAGE_KEY = 'cyvora_risks';
const VULNERABILITIES_KEY = 'cyvora_vulnerabilities';

const emptyForm = {
  title: '',
  vulnerabilityId: '',
  likelihood: 1,
  impact: 1,
  assessmentDate: '',
  status: 'Under Review',
  description: ''
};

const statusValues = ['Under Review', 'Approved', 'Mitigated'];

const riskOrder = {
  Low: 1,
  Medium: 2,
  High: 3,
  Critical: 4
};

const labels = {
  en: {
    title: 'Risk Assessments',
    subtitle: 'Evaluate, calculate and monitor cybersecurity risks.',
    total: 'Total Assessments',
    editAssessment: 'Edit Assessment',
    createAssessment: 'Create Risk Assessment',
    assessmentTitle: 'Assessment Title',
    titlePlaceholder: 'Example: Server Security Risk',
    relatedVulnerability: 'Related Vulnerability',
    selectVulnerability: 'Select a vulnerability',
    likelihood: 'Likelihood (1–5)',
    impact: 'Impact (1–5)',
    date: 'Assessment Date',
    status: 'Status',
    underReview: 'Under Review',
    approved: 'Approved',
    mitigated: 'Mitigated',
    description: 'Description',
    descriptionPlaceholder: 'Describe the potential risk...',
    score: 'Calculated Risk Score',
    save: 'Save Changes',
    create: 'Create Assessment',
    cancel: 'Cancel',
    records: 'Risk Assessment Records',
    search: 'Search assessments...',
    assessment: 'Assessment',
    vulnerability: 'Vulnerability',
    riskLevel: 'Risk Level',
    actions: 'Actions',
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
    edit: 'Edit',
    delete: 'Delete',
    details: 'Details',
    back: 'Back to Assessments',
    exportCSV: 'Export CSV',
    exportPDF: 'Export PDF',
    noRecords: 'No risk assessments found.',
    unknown: 'Unknown Vulnerability',
    invalid: 'Please complete all required fields and select a valid vulnerability.',
    invalidValues: 'Likelihood and impact must be between 1 and 5.',
    invalidTitle: 'Title must contain at least 3 characters.',
    updated: 'Risk assessment updated successfully!',
    added: 'Risk assessment added successfully!',
    deleted: 'Risk assessment deleted successfully!',
    confirmDelete: 'Delete this risk assessment?',
    all: 'All',
    filterLevel: 'Filter by risk level',
    filterStatus: 'Filter by status',
    filterVulnerability: 'Filter by vulnerability',
    sortBy: 'Sort by',
    sortTitle: 'Assessment title',
    sortScore: 'Risk score',
    sortDate: 'Assessment date',
    sortLevel: 'Risk level',
    sortStatus: 'Status',
    ascending: 'Ascending',
    descending: 'Descending',
    perPage: 'Rows per page',
    page: 'Page',
    of: 'of',
    previous: 'Previous',
    next: 'Next',
    showing: 'Showing',
    results: 'results',
    reset: 'Reset filters',
    required: 'This field is required.',
    noDescription: 'No description provided.',
    noData: 'No data available to export.',
    exportSuccess: 'Export completed successfully.',
    exportError: 'An error occurred during export.'
  },

  fr: {
    title: 'Évaluations des risques',
    subtitle: 'Évaluer, calculer et surveiller les risques de cybersécurité.',
    total: 'Total des évaluations',
    editAssessment: 'Modifier l’évaluation',
    createAssessment: 'Créer une évaluation des risques',
    assessmentTitle: 'Titre de l’évaluation',
    titlePlaceholder: 'Exemple : Risque de sécurité du serveur',
    relatedVulnerability: 'Vulnérabilité associée',
    selectVulnerability: 'Sélectionner une vulnérabilité',
    likelihood: 'Probabilité (1–5)',
    impact: 'Impact (1–5)',
    date: 'Date de l’évaluation',
    status: 'Statut',
    underReview: 'En cours d’examen',
    approved: 'Approuvée',
    mitigated: 'Atténuée',
    description: 'Description',
    descriptionPlaceholder: 'Décrivez le risque potentiel...',
    score: 'Score de risque calculé',
    save: 'Enregistrer les modifications',
    create: 'Créer l’évaluation',
    cancel: 'Annuler',
    records: 'Registre des évaluations des risques',
    search: 'Rechercher des évaluations...',
    assessment: 'Évaluation',
    vulnerability: 'Vulnérabilité',
    riskLevel: 'Niveau de risque',
    actions: 'Actions',
    low: 'Faible',
    medium: 'Moyen',
    high: 'Élevé',
    critical: 'Critique',
    edit: 'Modifier',
    delete: 'Supprimer',
    details: 'Détails',
    back: 'Retour aux évaluations',
    exportCSV: 'Exporter CSV',
    exportPDF: 'Exporter PDF',
    noRecords: 'Aucune évaluation des risques trouvée.',
    unknown: 'Vulnérabilité inconnue',
    invalid: 'Veuillez remplir les champs obligatoires et sélectionner une vulnérabilité valide.',
    invalidValues: 'La probabilité et l’impact doivent être compris entre 1 et 5.',
    invalidTitle: 'Le titre doit contenir au moins 3 caractères.',
    updated: 'Évaluation des risques modifiée avec succès !',
    added: 'Évaluation des risques ajoutée avec succès !',
    deleted: 'Évaluation des risques supprimée avec succès !',
    confirmDelete: 'Supprimer cette évaluation des risques ?',
    all: 'Tous',
    filterLevel: 'Filtrer par niveau de risque',
    filterStatus: 'Filtrer par statut',
    filterVulnerability: 'Filtrer par vulnérabilité',
    sortBy: 'Trier par',
    sortTitle: 'Titre de l’évaluation',
    sortScore: 'Score de risque',
    sortDate: 'Date de l’évaluation',
    sortLevel: 'Niveau de risque',
    sortStatus: 'Statut',
    ascending: 'Croissant',
    descending: 'Décroissant',
    perPage: 'Lignes par page',
    page: 'Page',
    of: 'sur',
    previous: 'Précédent',
    next: 'Suivant',
    showing: 'Affichage de',
    results: 'résultats',
    reset: 'Réinitialiser les filtres',
    required: 'Ce champ est obligatoire.',
    noDescription: 'Aucune description fournie.',
    noData: 'Aucune donnée disponible.',
    exportSuccess: 'Exportation terminée avec succès.',
    exportError: 'Une erreur est survenue lors de l’exportation.'
  },

  es: {
    title: 'Evaluaciones de riesgos',
    subtitle: 'Evalúa, calcula y supervisa los riesgos de ciberseguridad.',
    total: 'Total de evaluaciones',
    editAssessment: 'Editar evaluación',
    createAssessment: 'Crear evaluación de riesgos',
    assessmentTitle: 'Título de la evaluación',
    titlePlaceholder: 'Ejemplo: Riesgo de seguridad del servidor',
    relatedVulnerability: 'Vulnerabilidad relacionada',
    selectVulnerability: 'Seleccionar una vulnerabilidad',
    likelihood: 'Probabilidad (1–5)',
    impact: 'Impacto (1–5)',
    date: 'Fecha de evaluación',
    status: 'Estado',
    underReview: 'En revisión',
    approved: 'Aprobada',
    mitigated: 'Mitigada',
    description: 'Descripción',
    descriptionPlaceholder: 'Describe el riesgo potencial...',
    score: 'Puntuación de riesgo calculada',
    save: 'Guardar cambios',
    create: 'Crear evaluación',
    cancel: 'Cancelar',
    records: 'Registros de evaluaciones de riesgos',
    search: 'Buscar evaluaciones...',
    assessment: 'Evaluación',
    vulnerability: 'Vulnerabilidad',
    riskLevel: 'Nivel de riesgo',
    actions: 'Acciones',
    low: 'Bajo',
    medium: 'Medio',
    high: 'Alto',
    critical: 'Crítico',
    edit: 'Editar',
    delete: 'Eliminar',
    details: 'Detalles',
    back: 'Volver a las evaluaciones',
    exportCSV: 'Exportar CSV',
    exportPDF: 'Exportar PDF',
    noRecords: 'No se encontraron evaluaciones de riesgos.',
    unknown: 'Vulnerabilidad desconocida',
    invalid: 'Completa todos los campos obligatorios y selecciona una vulnerabilidad válida.',
    invalidValues: 'La probabilidad y el impacto deben estar entre 1 y 5.',
    invalidTitle: 'El título debe contener al menos 3 caracteres.',
    updated: '¡Evaluación de riesgos actualizada correctamente!',
    added: '¡Evaluación de riesgos añadida correctamente!',
    deleted: '¡Evaluación de riesgos eliminada correctamente!',
    confirmDelete: '¿Deseas eliminar esta evaluación de riesgos?',
    all: 'Todos',
    filterLevel: 'Filtrar por nivel de riesgo',
    filterStatus: 'Filtrar por estado',
    filterVulnerability: 'Filtrar por vulnerabilidad',
    sortBy: 'Ordenar por',
    sortTitle: 'Título de la evaluación',
    sortScore: 'Puntuación de riesgo',
    sortDate: 'Fecha de evaluación',
    sortLevel: 'Nivel de riesgo',
    sortStatus: 'Estado',
    ascending: 'Ascendente',
    descending: 'Descendente',
    perPage: 'Filas por página',
    page: 'Página',
    of: 'de',
    previous: 'Anterior',
    next: 'Siguiente',
    showing: 'Mostrando',
    results: 'resultados',
    reset: 'Restablecer filtros',
    required: 'Este campo es obligatorio.',
    noDescription: 'No se ha proporcionado ninguna descripción.',
    noData: 'No hay datos disponibles para exportar.',
    exportSuccess: 'La exportación se ha completado correctamente.',
    exportError: 'Se ha producido un error durante la exportación.'
  },

  ar: {
    title: 'تقييم المخاطر',
    subtitle: 'تقييم وحساب ومراقبة مخاطر الأمن السيبراني.',
    total: 'إجمالي التقييمات',
    editAssessment: 'تعديل التقييم',
    createAssessment: 'إنشاء تقييم للمخاطر',
    assessmentTitle: 'عنوان التقييم',
    titlePlaceholder: 'مثال: مخاطر أمن الخادم',
    relatedVulnerability: 'الثغرة الأمنية المرتبطة',
    selectVulnerability: 'اختر ثغرة أمنية',
    likelihood: 'احتمالية الحدوث (1–5)',
    impact: 'التأثير (1–5)',
    date: 'تاريخ التقييم',
    status: 'الحالة',
    underReview: 'قيد المراجعة',
    approved: 'تمت الموافقة',
    mitigated: 'تم التخفيف',
    description: 'الوصف',
    descriptionPlaceholder: 'صف المخاطر المحتملة...',
    score: 'درجة المخاطر المحسوبة',
    save: 'حفظ التعديلات',
    create: 'إنشاء التقييم',
    cancel: 'إلغاء',
    records: 'سجلات تقييم المخاطر',
    search: 'البحث عن التقييمات...',
    assessment: 'التقييم',
    vulnerability: 'الثغرة الأمنية',
    riskLevel: 'مستوى المخاطر',
    actions: 'الإجراءات',
    low: 'منخفض',
    medium: 'متوسط',
    high: 'مرتفع',
    critical: 'حرج',
    edit: 'تعديل',
    delete: 'حذف',
    details: 'التفاصيل',
    back: 'العودة إلى التقييمات',
    exportCSV: 'تصدير CSV',
    exportPDF: 'تصدير PDF',
    noRecords: 'لا توجد تقييمات للمخاطر.',
    unknown: 'ثغرة أمنية غير معروفة',
    invalid: 'يرجى ملء الحقول المطلوبة واختيار ثغرة أمنية صحيحة.',
    invalidValues: 'يجب أن تكون الاحتمالية والتأثير بين 1 و5.',
    invalidTitle: 'يجب أن يحتوي العنوان على ثلاثة أحرف على الأقل.',
    updated: 'تم تحديث تقييم المخاطر بنجاح!',
    added: 'تمت إضافة تقييم المخاطر بنجاح!',
    deleted: 'تم حذف تقييم المخاطر بنجاح!',
    confirmDelete: 'هل تريد حذف تقييم المخاطر هذا؟',
    all: 'الكل',
    filterLevel: 'تصفية حسب مستوى المخاطر',
    filterStatus: 'تصفية حسب الحالة',
    filterVulnerability: 'تصفية حسب الثغرة',
    sortBy: 'ترتيب حسب',
    sortTitle: 'عنوان التقييم',
    sortScore: 'درجة المخاطر',
    sortDate: 'تاريخ التقييم',
    sortLevel: 'مستوى المخاطر',
    sortStatus: 'الحالة',
    ascending: 'تصاعدي',
    descending: 'تنازلي',
    perPage: 'عدد الصفوف في الصفحة',
    page: 'الصفحة',
    of: 'من',
    previous: 'السابق',
    next: 'التالي',
    showing: 'عرض',
    results: 'نتائج',
    reset: 'إعادة ضبط الفلاتر',
    required: 'هذا الحقل مطلوب.',
    noDescription: 'لا يوجد وصف.',
    noData: 'لا توجد بيانات متاحة للتصدير.',
    exportSuccess: 'تم التصدير بنجاح.',
    exportError: 'حدث خطأ أثناء التصدير.'
  }
};

function readStorage(key) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function getRiskLevel(score) {
  if (score <= 5) return 'Low';
  if (score <= 10) return 'Medium';
  if (score <= 15) return 'High';
  return 'Critical';
}

function getScore(item) {
  return Number(item.likelihood || 1) * Number(item.impact || 1);
}

function RiskAssessments({ language = 'en' }) {
  const t = labels[language] || labels.en;
  const isRTL = language === 'ar';

  const [vulnerabilities, setVulnerabilities] = useState(() =>
    readStorage(VULNERABILITIES_KEY)
  );

  const [assessments, setAssessments] = useState(() =>
    readStorage(STORAGE_KEY)
  );

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [selectedAssessment, setSelectedAssessment] = useState(null);

  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [vulnerabilityFilter, setVulnerabilityFilter] = useState('All');

  const [sortBy, setSortBy] = useState('assessmentDate');
  const [sortDirection, setSortDirection] = useState('desc');

  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assessments));
  }, [assessments]);

  useEffect(() => {
    const refreshVulnerabilities = () => {
      setVulnerabilities(readStorage(VULNERABILITIES_KEY));
    };

    window.addEventListener('focus', refreshVulnerabilities);

    return () => {
      window.removeEventListener('focus', refreshVulnerabilities);
    };
  }, []);

  function getVulnerabilityName(id) {
    const vulnerability = vulnerabilities.find(
      item => String(item.id) === String(id)
    );

    return vulnerability ? vulnerability.title : t.unknown;
  }

  function translateRiskLevel(level) {
    const levels = {
      Low: t.low,
      Medium: t.medium,
      High: t.high,
      Critical: t.critical
    };

    return levels[level] || level;
  }

  function translateStatus(status) {
    const statuses = {
      'Under Review': t.underReview,
      Approved: t.approved,
      Mitigated: t.mitigated
    };

    return statuses[status] || status;
  }

  function validateField(name, value) {
    if (name === 'title') {
      if (!value.trim()) return t.required;
      if (value.trim().length < 3) return t.invalidTitle;
    }

    if (name === 'vulnerabilityId') {
      if (!value) return t.required;

      const exists = vulnerabilities.some(
        item => String(item.id) === String(value)
      );

      if (!exists) return t.invalid;
    }

    if (name === 'assessmentDate') {
      if (!value) return t.required;

      const date = new Date(`${value}T00:00:00`);

      if (Number.isNaN(date.getTime())) {
        return t.required;
      }
    }

    if (name === 'likelihood' || name === 'impact') {
      const number = Number(value);

      if (
        !Number.isInteger(number) ||
        number < 1 ||
        number > 5
      ) {
        return t.invalidValues;
      }
    }

    return '';
  }

  function validateForm() {
    const newErrors = {};

    ['title', 'vulnerabilityId', 'assessmentDate'].forEach(name => {
      const error = validateField(name, form[name] || '');

      if (error) newErrors[name] = error;
    });

    ['likelihood', 'impact'].forEach(name => {
      const error = validateField(name, form[name]);

      if (error) newErrors[name] = error;
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));

    setErrors(previous => ({
      ...previous,
      [name]: validateField(name, value)
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    const likelihood = Number(form.likelihood);
    const impact = Number(form.impact);
    const score = likelihood * impact;

    const assessment = {
      ...form,
      likelihood,
      impact,
      score,
      riskLevel: getRiskLevel(score),
      vulnerabilityId: Number(form.vulnerabilityId),
      id: editingId !== null ? editingId : Date.now()
    };

    if (editingId !== null) {
      setAssessments(previous =>
        previous.map(item =>
          item.id === editingId ? assessment : item
        )
      );

      alert(t.updated);
    } else {
      setAssessments(previous => [...previous, assessment]);
      alert(t.added);
    }

    setForm(emptyForm);
    setErrors({});
    setEditingId(null);
    setCurrentPage(1);
  }

  function handleEdit(item) {
    setForm({
      title: item.title || '',
      vulnerabilityId: String(item.vulnerabilityId || ''),
      likelihood: String(item.likelihood || 1),
      impact: String(item.impact || 1),
      assessmentDate: item.assessmentDate || '',
      status: statusValues.includes(item.status)
        ? item.status
        : 'Under Review',
      description: item.description || ''
    });

    setErrors({});
    setEditingId(item.id);
    setSelectedAssessment(null);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleDelete(id) {
    if (window.confirm(t.confirmDelete)) {
      setAssessments(previous =>
        previous.filter(item => item.id !== id)
      );

      if (
        selectedAssessment &&
        selectedAssessment.id === id
      ) {
        setSelectedAssessment(null);
      }

      alert(t.deleted);
    }
  }

  function handleCancel() {
    setForm(emptyForm);
    setErrors({});
    setEditingId(null);
  }

  function resetFilters() {
    setSearch('');
    setLevelFilter('All');
    setStatusFilter('All');
    setVulnerabilityFilter('All');
    setSortBy('assessmentDate');
    setSortDirection('desc');
    setCurrentPage(1);
  }

  const currentScore =
    Number(form.likelihood) * Number(form.impact);

  const currentRiskLevel = getRiskLevel(currentScore);

  const filteredAssessments = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    const result = assessments.filter(item => {
      const vulnerabilityName = getVulnerabilityName(
        item.vulnerabilityId
      );

      const score = getScore(item);
      const level = getRiskLevel(score);

      const matchesSearch = [
        item.title,
        level,
        item.status,
        item.assessmentDate,
        vulnerabilityName,
        item.description
      ].some(value =>
        String(value || '').toLowerCase().includes(searchText)
      );

      return (
        matchesSearch &&
        (levelFilter === 'All' || level === levelFilter) &&
        (statusFilter === 'All' || item.status === statusFilter) &&
        (
          vulnerabilityFilter === 'All' ||
          String(item.vulnerabilityId) === String(vulnerabilityFilter)
        )
      );
    });

    result.sort((a, b) => {
      let comparison = 0;

      if (sortBy === 'score') {
        comparison = getScore(a) - getScore(b);
      } else if (sortBy === 'riskLevel') {
        comparison =
          riskOrder[getRiskLevel(getScore(a))] -
          riskOrder[getRiskLevel(getScore(b))];
      } else {
        let valueA;
        let valueB;

        if (sortBy === 'vulnerabilityName') {
          valueA = getVulnerabilityName(a.vulnerabilityId);
          valueB = getVulnerabilityName(b.vulnerabilityId);
        } else {
          valueA = a[sortBy] || '';
          valueB = b[sortBy] || '';
        }

        comparison = String(valueA).localeCompare(
          String(valueB),
          language,
          { numeric: true, sensitivity: 'base' }
        );
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [
    assessments,
    vulnerabilities,
    search,
    levelFilter,
    statusFilter,
    vulnerabilityFilter,
    sortBy,
    sortDirection,
    language
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    levelFilter,
    statusFilter,
    vulnerabilityFilter,
    sortBy,
    sortDirection,
    itemsPerPage
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAssessments.length / itemsPerPage)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * itemsPerPage;

  const paginatedAssessments = filteredAssessments.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  function prepareExportData(items) {
    return items.map(item => ({
      ...item,
      vulnerabilityName: getVulnerabilityName(item.vulnerabilityId),
      score: getScore(item),
      riskLevel: translateRiskLevel(getRiskLevel(getScore(item))),
      status: translateStatus(item.status)
    }));
  }

  const exportColumns = [
    { header: t.assessmentTitle, dataKey: 'title' },
    { header: t.vulnerability, dataKey: 'vulnerabilityName' },
    { header: t.likelihood, dataKey: 'likelihood' },
    { header: t.impact, dataKey: 'impact' },
    { header: t.score, dataKey: 'score' },
    { header: t.riskLevel, dataKey: 'riskLevel' },
    { header: t.date, dataKey: 'assessmentDate' },
    { header: t.status, dataKey: 'status' },
    { header: t.description, dataKey: 'description' }
  ];

  function handleExportCSV() {
    if (filteredAssessments.length === 0) {
      alert(t.noData);
      return;
    }

    try {
      exportToCSV(
        prepareExportData(filteredAssessments),
        exportColumns,
        'risk-assessments'
      );

      alert(t.exportSuccess);
    } catch (error) {
      console.error('CYVORA risk CSV export error:', error);
      alert(t.exportError);
    }
  }

  function handleExportPDF(item) {
    try {
      exportToPDF(
        prepareExportData([item]),
        exportColumns,
        t.details,
        `risk-assessment-${item.id}`
      );

      alert(t.exportSuccess);
    } catch (error) {
      console.error('CYVORA risk PDF export error:', error);
      alert(t.exportError);
    }
  }

  if (selectedAssessment) {
    const score = getScore(selectedAssessment);
    const level = getRiskLevel(score);

    return (
      <section className="risks-page" dir={isRTL ? 'rtl' : 'ltr'}>
        <div className="risks-heading">
          <div>
            <h1>{t.details}</h1>
            <p>{selectedAssessment.title}</p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedAssessment(null)}
          >
            {t.back}
          </button>
        </div>

        <div className="risk-form">
          <h2>{selectedAssessment.title}</h2>

          <div className="risk-grid">
            <div>
              <label>{t.assessmentTitle}</label>
              <p>{selectedAssessment.title}</p>
            </div>

            <div>
              <label>{t.relatedVulnerability}</label>
              <p>
                {getVulnerabilityName(selectedAssessment.vulnerabilityId)}
              </p>
            </div>

            <div>
              <label>{t.likelihood}</label>
              <p>{selectedAssessment.likelihood}</p>
            </div>

            <div>
              <label>{t.impact}</label>
              <p>{selectedAssessment.impact}</p>
            </div>

            <div>
              <label>{t.score}</label>
              <p>{score} / 25</p>
            </div>

            <div>
              <label>{t.riskLevel}</label>
              <p>
                <span className={`risk-level ${level.toLowerCase()}`}>
                  {translateRiskLevel(level)}
                </span>
              </p>
            </div>

            <div>
              <label>{t.date}</label>
              <p>{selectedAssessment.assessmentDate}</p>
            </div>

            <div>
              <label>{t.status}</label>
              <p>{translateStatus(selectedAssessment.status)}</p>
            </div>

            <div className="risk-full">
              <label>{t.description}</label>
              <p>
                {selectedAssessment.description || t.noDescription}
              </p>
            </div>
          </div>

          <div className="risk-actions">
            <button
              type="button"
              onClick={() => handleExportPDF(selectedAssessment)}
            >
              {t.exportPDF}
            </button>

            <button
              type="button"
              onClick={() => handleEdit(selectedAssessment)}
            >
              {t.edit}
            </button>

            <button
              type="button"
              className="risk-delete"
              onClick={() => handleDelete(selectedAssessment.id)}
            >
              {t.delete}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="risks-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="risks-heading">
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <span>
          {t.total}: {assessments.length}
        </span>
      </div>

      <form className="risk-form" onSubmit={handleSubmit}>
        <h2>
          {editingId !== null
            ? t.editAssessment
            : t.createAssessment}
        </h2>

        <div className="risk-grid">
          <div>
            <label>{t.assessmentTitle}</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder={t.titlePlaceholder}
              required
              minLength={3}
            />
            {errors.title && (
              <small className="validation-error">{errors.title}</small>
            )}
          </div>

          <div>
            <label>{t.relatedVulnerability}</label>
            <select
              name="vulnerabilityId"
              value={form.vulnerabilityId}
              onChange={handleChange}
              required
            >
              <option value="">{t.selectVulnerability}</option>
              {vulnerabilities.map(item => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
            {errors.vulnerabilityId && (
              <small className="validation-error">
                {errors.vulnerabilityId}
              </small>
            )}
          </div>

          <div>
            <label>{t.likelihood}</label>
            <select
              name="likelihood"
              value={form.likelihood}
              onChange={handleChange}
            >
              {[1, 2, 3, 4, 5].map(value => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
            {errors.likelihood && (
              <small className="validation-error">
                {errors.likelihood}
              </small>
            )}
          </div>

          <div>
            <label>{t.impact}</label>
            <select
              name="impact"
              value={form.impact}
              onChange={handleChange}
            >
              {[1, 2, 3, 4, 5].map(value => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
            {errors.impact && (
              <small className="validation-error">
                {errors.impact}
              </small>
            )}
          </div>

          <div>
            <label>{t.date}</label>
            <input
              type="date"
              name="assessmentDate"
              value={form.assessmentDate}
              onChange={handleChange}
              required
            />
            {errors.assessmentDate && (
              <small className="validation-error">
                {errors.assessmentDate}
              </small>
            )}
          </div>

          <div>
            <label>{t.status}</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              {statusValues.map(status => (
                <option key={status} value={status}>
                  {translateStatus(status)}
                </option>
              ))}
            </select>
          </div>

          <div className="risk-full">
            <label>{t.description}</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="3"
              placeholder={t.descriptionPlaceholder}
            />
          </div>
        </div>

        <div className="risk-preview">
          <span>{t.score}</span>
          <strong>{currentScore} / 25</strong>
          <span className={`risk-level ${currentRiskLevel.toLowerCase()}`}>
            {translateRiskLevel(currentRiskLevel)}
          </span>
        </div>

        <div className="risk-actions">
          <button type="submit">
            {editingId !== null ? t.save : t.create}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="risk-cancel"
              onClick={handleCancel}
            >
              {t.cancel}
            </button>
          )}
        </div>
      </form>

      <div className="risk-list">
        <div className="risk-list-heading">
          <h2>{t.records}</h2>

          <input
            placeholder={t.search}
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>

        <div className="risk-toolbar">
          <select
            value={levelFilter}
            onChange={event => setLevelFilter(event.target.value)}
          >
            <option value="All">{t.filterLevel}: {t.all}</option>
            <option value="Low">{t.low}</option>
            <option value="Medium">{t.medium}</option>
            <option value="High">{t.high}</option>
            <option value="Critical">{t.critical}</option>
          </select>

          <select
            value={statusFilter}
            onChange={event => setStatusFilter(event.target.value)}
          >
            <option value="All">{t.filterStatus}: {t.all}</option>
            {statusValues.map(status => (
              <option key={status} value={status}>
                {translateStatus(status)}
              </option>
            ))}
          </select>

          <select
            value={vulnerabilityFilter}
            onChange={event => setVulnerabilityFilter(event.target.value)}
          >
            <option value="All">
              {t.filterVulnerability}: {t.all}
            </option>
            {vulnerabilities.map(item => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={event => setSortBy(event.target.value)}
          >
            <option value="assessmentDate">{t.sortDate}</option>
            <option value="title">{t.sortTitle}</option>
            <option value="score">{t.sortScore}</option>
            <option value="riskLevel">{t.sortLevel}</option>
            <option value="status">{t.sortStatus}</option>
            <option value="vulnerabilityName">{t.vulnerability}</option>
          </select>

          <select
            value={sortDirection}
            onChange={event => setSortDirection(event.target.value)}
          >
            <option value="asc">{t.ascending}</option>
            <option value="desc">{t.descending}</option>
          </select>

          <button type="button" onClick={resetFilters}>
            {t.reset}
          </button>

          <button type="button" onClick={handleExportCSV}>
            {t.exportCSV}
          </button>
        </div>

        <div className="risk-table-wrapper">
          <table className="risk-table">
            <thead>
              <tr>
                <th>{t.assessment}</th>
                <th>{t.vulnerability}</th>
                <th>{t.likelihood}</th>
                <th>{t.impact}</th>
                <th>{t.score}</th>
                <th>{t.riskLevel}</th>
                <th>{t.status}</th>
                <th>{t.actions}</th>
              </tr>
            </thead>

            <tbody>
              {paginatedAssessments.length > 0 ? (
                paginatedAssessments.map(item => {
                  const score = getScore(item);
                  const level = getRiskLevel(score);

                  return (
                    <tr key={item.id}>
                      <td>{item.title}</td>
                      <td>{getVulnerabilityName(item.vulnerabilityId)}</td>
                      <td>{item.likelihood}</td>
                      <td>{item.impact}</td>
                      <td>{score}/25</td>
                      <td>
                        <span className={`risk-level ${level.toLowerCase()}`}>
                          {translateRiskLevel(level)}
                        </span>
                      </td>
                      <td>{translateStatus(item.status)}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => setSelectedAssessment(item)}
                        >
                          {t.details}
                        </button>

                        <button
                          type="button"
                          className="risk-edit"
                          onClick={() => handleEdit(item)}
                        >
                          {t.edit}
                        </button>

                        <button
                          type="button"
                          className="risk-delete"
                          onClick={() => handleDelete(item.id)}
                        >
                          {t.delete}
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="8">{t.noRecords}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="risk-pagination">
          <div className="risk-page-size">
            <label>{t.perPage}</label>
            <select
              value={itemsPerPage}
              onChange={event => setItemsPerPage(Number(event.target.value))}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          <span className="risk-page-info">
            {t.showing} {filteredAssessments.length === 0 ? 0 : startIndex + 1}
            –{Math.min(startIndex + itemsPerPage, filteredAssessments.length)}
            {' '}{t.results}
          </span>

          <div className="risk-page-buttons">
            <button
              type="button"
              disabled={safeCurrentPage <= 1}
              onClick={() => setCurrentPage(page => page - 1)}
            >
              {t.previous}
            </button>

            <span>
              {t.page} {safeCurrentPage} {t.of} {totalPages}
            </span>

            <button
              type="button"
              disabled={safeCurrentPage >= totalPages}
              onClick={() => setCurrentPage(page => page + 1)}
            >
              {t.next}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RiskAssessments;