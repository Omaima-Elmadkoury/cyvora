import { useEffect, useMemo, useState } from 'react';
import { exportToCSV, exportToPDF } from '../utils/exportData';
import './SecurityIncidents.css';

const STORAGE_KEY = 'cyvora_incidents';
const ASSETS_KEY = 'cyvora_assets';

const emptyForm = {
  title: '',
  assetId: '',
  incidentType: 'Suspicious Login',
  severity: 'Medium',
  incidentDate: '',
  status: 'Open',
  description: ''
};

const typeValues = [
  'Suspicious Login',
  'Malware Attack',
  'Data Breach',
  'Phishing',
  'Unauthorized Access',
  'Other'
];

const severityValues = ['Low', 'Medium', 'High', 'Critical'];
const statusValues = ['Open', 'Investigating', 'Resolved'];

const severityOrder = {
  Low: 1,
  Medium: 2,
  High: 3,
  Critical: 4
};

const labels = {
  en: {
    title: 'Security Incidents',
    subtitle: 'Detect, record and monitor security incidents.',
    total: 'Total Incidents',
    edit: 'Edit Incident',
    editButton: 'Edit',
    add: 'Report New Incident',
    incidentTitle: 'Incident Title',
    asset: 'Affected Digital Asset',
    selectAsset: 'Select an asset',
    type: 'Incident Type',
    severity: 'Severity',
    date: 'Incident Date',
    status: 'Status',
    description: 'Description',
    save: 'Save Changes',
    cancel: 'Cancel',
    records: 'Incident Records',
    search: 'Search incidents...',
    actions: 'Actions',
    delete: 'Delete',
    details: 'Details',
    back: 'Back to incidents',
    exportCSV: 'Export CSV',
    exportPDF: 'Export PDF',
    noData: 'No incidents found.',
    invalidAsset: 'Please select a valid digital asset.',
    added: 'Incident added successfully!',
    updated: 'Incident updated successfully!',
    deleted: 'Incident deleted successfully!',
    confirmDelete: 'Delete this security incident?',
    unknown: 'Unknown Asset',
    all: 'All',
    filterSeverity: 'Filter by severity',
    filterStatus: 'Filter by status',
    filterAsset: 'Filter by asset',
    sortBy: 'Sort by',
    sortTitle: 'Incident title',
    sortSeverity: 'Severity',
    sortDate: 'Incident date',
    sortStatus: 'Status',
    sortAsset: 'Asset name',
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
    requiredTitle: 'Incident title is required.',
    requiredAsset: 'Please select an affected asset.',
    requiredDate: 'Incident date is required.',
    invalidDate: 'Please enter a valid incident date.',
    notAvailable: 'Not available',
    types: [
      'Suspicious Login',
      'Malware Attack',
      'Data Breach',
      'Phishing',
      'Unauthorized Access',
      'Other'
    ],
    severities: ['Low', 'Medium', 'High', 'Critical'],
    statuses: ['Open', 'Investigating', 'Resolved']
  },

  fr: {
    title: 'Incidents de sécurité',
    subtitle: 'Détectez, enregistrez et surveillez les incidents de sécurité.',
    total: 'Total des incidents',
    edit: "Modifier l'incident",
    editButton: 'Modifier',
    add: 'Signaler un nouvel incident',
    incidentTitle: "Titre de l'incident",
    asset: 'Actif numérique concerné',
    selectAsset: 'Sélectionner un actif',
    type: "Type d'incident",
    severity: 'Gravité',
    date: "Date de l'incident",
    status: 'Statut',
    description: 'Description',
    save: 'Enregistrer les modifications',
    cancel: 'Annuler',
    records: "Registre des incidents",
    search: 'Rechercher des incidents...',
    actions: 'Actions',
    delete: 'Supprimer',
    details: 'Détails',
    back: 'Retour aux incidents',
    exportCSV: 'Exporter CSV',
    exportPDF: 'Exporter PDF',
    noData: 'Aucun incident trouvé.',
    invalidAsset: 'Veuillez sélectionner un actif numérique valide.',
    added: 'Incident ajouté avec succès !',
    updated: 'Incident modifié avec succès !',
    deleted: 'Incident supprimé avec succès !',
    confirmDelete: 'Supprimer cet incident de sécurité ?',
    unknown: 'Actif inconnu',
    all: 'Tous',
    filterSeverity: 'Filtrer par gravité',
    filterStatus: 'Filtrer par statut',
    filterAsset: 'Filtrer par actif',
    sortBy: 'Trier par',
    sortTitle: "Titre de l'incident",
    sortSeverity: 'Gravité',
    sortDate: "Date de l'incident",
    sortStatus: 'Statut',
    sortAsset: "Nom de l'actif",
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
    requiredTitle: "Le titre de l'incident est obligatoire.",
    requiredAsset: 'Veuillez sélectionner un actif concerné.',
    requiredDate: "La date de l'incident est obligatoire.",
    invalidDate: "Veuillez saisir une date d'incident valide.",
    notAvailable: 'Non disponible',
    types: [
      'Connexion suspecte',
      'Attaque par logiciel malveillant',
      'Violation de données',
      'Hameçonnage',
      'Accès non autorisé',
      'Autre'
    ],
    severities: ['Faible', 'Moyenne', 'Élevée', 'Critique'],
    statuses: ['Ouvert', 'En investigation', 'Résolu']
  },

  ar: {
    title: 'الحوادث الأمنية',
    subtitle: 'اكتشاف الحوادث الأمنية وتسجيلها ومراقبتها.',
    total: 'إجمالي الحوادث',
    edit: 'تعديل الحادث',
    editButton: 'تعديل',
    add: 'الإبلاغ عن حادث جديد',
    incidentTitle: 'عنوان الحادث',
    asset: 'الأصل الرقمي المتأثر',
    selectAsset: 'اختر أصلاً',
    type: 'نوع الحادث',
    severity: 'مستوى الخطورة',
    date: 'تاريخ الحادث',
    status: 'الحالة',
    description: 'الوصف',
    save: 'حفظ التعديلات',
    cancel: 'إلغاء',
    records: 'سجل الحوادث',
    search: 'البحث عن الحوادث...',
    actions: 'الإجراءات',
    delete: 'حذف',
    details: 'التفاصيل',
    back: 'العودة إلى الحوادث',
    exportCSV: 'تصدير CSV',
    exportPDF: 'تصدير PDF',
    noData: 'لم يتم العثور على حوادث.',
    invalidAsset: 'يرجى اختيار أصل رقمي صحيح.',
    added: 'تمت إضافة الحادث بنجاح!',
    updated: 'تم تعديل الحادث بنجاح!',
    deleted: 'تم حذف الحادث بنجاح!',
    confirmDelete: 'هل تريد حذف هذا الحادث الأمني؟',
    unknown: 'أصل غير معروف',
    all: 'الكل',
    filterSeverity: 'تصفية حسب الخطورة',
    filterStatus: 'تصفية حسب الحالة',
    filterAsset: 'تصفية حسب الأصل',
    sortBy: 'ترتيب حسب',
    sortTitle: 'عنوان الحادث',
    sortSeverity: 'مستوى الخطورة',
    sortDate: 'تاريخ الحادث',
    sortStatus: 'الحالة',
    sortAsset: 'اسم الأصل',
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
    requiredTitle: 'عنوان الحادث مطلوب.',
    requiredAsset: 'يرجى اختيار الأصل المتأثر.',
    requiredDate: 'تاريخ الحادث مطلوب.',
    invalidDate: 'يرجى إدخال تاريخ صحيح للحادث.',
    notAvailable: 'غير متوفر',
    types: [
      'تسجيل دخول مشبوه',
      'هجوم برمجيات خبيثة',
      'اختراق البيانات',
      'التصيد الاحتيالي',
      'وصول غير مصرح به',
      'أخرى'
    ],
    severities: ['منخفض', 'متوسط', 'مرتفع', 'حرج'],
    statuses: ['مفتوح', 'قيد التحقيق', 'تم الحل']
  },

  es: {
    title: 'Incidentes de seguridad',
    subtitle: 'Detecta, registra y supervisa los incidentes de seguridad.',
    total: 'Total de incidentes',
    edit: 'Editar incidente',
    editButton: 'Editar',
    add: 'Informar de un nuevo incidente',
    incidentTitle: 'Título del incidente',
    asset: 'Activo digital afectado',
    selectAsset: 'Seleccionar un activo',
    type: 'Tipo de incidente',
    severity: 'Gravedad',
    date: 'Fecha del incidente',
    status: 'Estado',
    description: 'Descripción',
    save: 'Guardar cambios',
    cancel: 'Cancelar',
    records: 'Registro de incidentes',
    search: 'Buscar incidentes...',
    actions: 'Acciones',
    delete: 'Eliminar',
    details: 'Detalles',
    back: 'Volver a los incidentes',
    exportCSV: 'Exportar CSV',
    exportPDF: 'Exportar PDF',
    noData: 'No se encontraron incidentes.',
    invalidAsset: 'Selecciona un activo digital válido.',
    added: '¡Incidente añadido correctamente!',
    updated: '¡Incidente actualizado correctamente!',
    deleted: '¡Incidente eliminado correctamente!',
    confirmDelete: '¿Deseas eliminar este incidente de seguridad?',
    unknown: 'Activo desconocido',
    all: 'Todos',
    filterSeverity: 'Filtrar por gravedad',
    filterStatus: 'Filtrar por estado',
    filterAsset: 'Filtrar por activo',
    sortBy: 'Ordenar por',
    sortTitle: 'Título del incidente',
    sortSeverity: 'Gravedad',
    sortDate: 'Fecha del incidente',
    sortStatus: 'Estado',
    sortAsset: 'Nombre del activo',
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
    requiredTitle: 'El título del incidente es obligatorio.',
    requiredAsset: 'Selecciona un activo afectado.',
    requiredDate: 'La fecha del incidente es obligatoria.',
    invalidDate: 'Introduce una fecha válida para el incidente.',
    notAvailable: 'No disponible',
    types: [
      'Inicio de sesión sospechoso',
      'Ataque de malware',
      'Filtración de datos',
      'Phishing',
      'Acceso no autorizado',
      'Otro'
    ],
    severities: ['Baja', 'Media', 'Alta', 'Crítica'],
    statuses: ['Abierto', 'En investigación', 'Resuelto']
  }
};

function readStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function SecurityIncidents({ language = 'en' }) {
  const t = labels[language] || labels.en;

  const [assets, setAssets] = useState(() => readStorage(ASSETS_KEY));
  const [incidents, setIncidents] = useState(() => readStorage(STORAGE_KEY));

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [errors, setErrors] = useState({});

  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [assetFilter, setAssetFilter] = useState('All');

  const [sortBy, setSortBy] = useState('incidentDate');
  const [sortDirection, setSortDirection] = useState('desc');

  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(incidents));
  }, [incidents]);

  useEffect(() => {
    const refreshAssets = () => {
      setAssets(readStorage(ASSETS_KEY));
    };

    window.addEventListener('focus', refreshAssets);

    return () => {
      window.removeEventListener('focus', refreshAssets);
    };
  }, []);

  const getAssetName = (assetId) => {
    const asset = assets.find(
      item => String(item.id) === String(assetId)
    );

    return asset ? asset.assetName : t.unknown;
  };

  const translateType = (value) => {
    const index = typeValues.indexOf(value);
    return index >= 0 ? t.types[index] : value || t.notAvailable;
  };

  const translateSeverity = (value) => {
    const index = severityValues.indexOf(value);
    return index >= 0 ? t.severities[index] : value || t.notAvailable;
  };

  const translateStatus = (value) => {
    const index = statusValues.indexOf(value);
    return index >= 0 ? t.statuses[index] : value || t.notAvailable;
  };

  function validateField(name, value) {
    if (name === 'title' && !String(value || '').trim()) {
      return t.requiredTitle;
    }

    if (name === 'assetId') {
      if (!value) return t.requiredAsset;

      const validAsset = assets.some(
        asset => String(asset.id) === String(value)
      );

      if (!validAsset) return t.invalidAsset;
    }

    if (name === 'incidentDate') {
      if (!value) return t.requiredDate;

      const date = new Date(`${value}T00:00:00`);

      if (Number.isNaN(date.getTime())) {
        return t.invalidDate;
      }
    }

    return '';
  }

  function validateForm() {
    const newErrors = {
      title: validateField('title', form.title),
      assetId: validateField('assetId', form.assetId),
      incidentDate: validateField('incidentDate', form.incidentDate)
    };

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  }

  const filteredIncidents = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    const result = incidents.filter(item => {
      const assetName = getAssetName(item.assetId);

      const matchesSearch = [
        item.title,
        item.incidentType,
        item.severity,
        item.status,
        item.incidentDate,
        item.description,
        assetName
      ].some(value =>
        String(value || '').toLowerCase().includes(searchText)
      );

      return (
        matchesSearch &&
        (severityFilter === 'All' || item.severity === severityFilter) &&
        (statusFilter === 'All' || item.status === statusFilter) &&
        (assetFilter === 'All' ||
          String(item.assetId) === String(assetFilter))
      );
    });

    result.sort((a, b) => {
      let comparison = 0;

      if (sortBy === 'severity') {
        comparison =
          (severityOrder[a.severity] || 0) -
          (severityOrder[b.severity] || 0);
      } else {
        const valueA = sortBy === 'assetName'
          ? getAssetName(a.assetId)
          : a[sortBy] || '';

        const valueB = sortBy === 'assetName'
          ? getAssetName(b.assetId)
          : b[sortBy] || '';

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
    incidents,
    assets,
    search,
    severityFilter,
    statusFilter,
    assetFilter,
    sortBy,
    sortDirection,
    language
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    severityFilter,
    statusFilter,
    assetFilter,
    itemsPerPage
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredIncidents.length / itemsPerPage)
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * itemsPerPage;

  const paginatedIncidents = filteredIncidents.slice(
    startIndex,
    startIndex + itemsPerPage
  );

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

    const selectedAssetId = Number(form.assetId);

    if (editingId !== null) {
      setIncidents(previous =>
        previous.map(item =>
          item.id === editingId
            ? {
                ...form,
                assetId: selectedAssetId,
                id: editingId
              }
            : item
        )
      );

      alert(t.updated);
    } else {
      setIncidents(previous => [
        ...previous,
        {
          ...form,
          assetId: selectedAssetId,
          id: Date.now()
        }
      ]);

      alert(t.added);
    }

    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  function handleEdit(item) {
    setSelectedIncident(null);

    setForm({
      ...item,
      assetId: String(item.assetId)
    });

    setEditingId(item.id);
    setErrors({});

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  function handleDelete(id) {
    if (!window.confirm(t.confirmDelete)) return;

    setIncidents(previous =>
      previous.filter(item => item.id !== id)
    );

    if (
      selectedIncident &&
      String(selectedIncident.id) === String(id)
    ) {
      setSelectedIncident(null);
    }

    alert(t.deleted);
  }

  function handleCancel() {
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  function resetFilters() {
    setSearch('');
    setSeverityFilter('All');
    setStatusFilter('All');
    setAssetFilter('All');
    setSortBy('incidentDate');
    setSortDirection('desc');
    setCurrentPage(1);
  }

  function getExportRows(items) {
    return items.map(item => ({
      title: item.title || '',
      assetName: getAssetName(item.assetId),
      incidentType: translateType(item.incidentType),
      severity: translateSeverity(item.severity),
      incidentDate: item.incidentDate || '',
      status: translateStatus(item.status),
      description: item.description || ''
    }));
  }

  const exportColumns = [
    { header: t.incidentTitle, dataKey: 'title' },
    { header: t.asset, dataKey: 'assetName' },
    { header: t.type, dataKey: 'incidentType' },
    { header: t.severity, dataKey: 'severity' },
    { header: t.date, dataKey: 'incidentDate' },
    { header: t.status, dataKey: 'status' },
    { header: t.description, dataKey: 'description' }
  ];

  function handleExportCSV() {
    if (filteredIncidents.length === 0) {
      alert(t.noData);
      return;
    }

    exportToCSV(
      getExportRows(filteredIncidents),
      exportColumns,
      'security-incidents'
    );
  }

  function handleExportPDF(item) {
    if (!item) return;

    exportToPDF(
      getExportRows([item]),
      exportColumns,
      t.title,
      `security-incident-${item.id}`
    );
  }

  if (selectedIncident) {
    const currentIncident = incidents.find(
      item => String(item.id) === String(selectedIncident.id)
    );

    if (!currentIncident) {
      setSelectedIncident(null);
      return null;
    }

    return (
      <section
        className="incidents-page"
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="incidents-heading">
          <div>
            <h1>{t.details}</h1>
            <p>{currentIncident.title}</p>
          </div>
        </div>

        <div className="incident-form">
          <h2>{t.details}</h2>

          <div className="incident-grid">
            <div>
              <label>{t.incidentTitle}</label>
              <p>{currentIncident.title}</p>
            </div>

            <div>
              <label>{t.asset}</label>
              <p>{getAssetName(currentIncident.assetId)}</p>
            </div>

            <div>
              <label>{t.type}</label>
              <p>{translateType(currentIncident.incidentType)}</p>
            </div>

            <div>
              <label>{t.severity}</label>
              <p>{translateSeverity(currentIncident.severity)}</p>
            </div>

            <div>
              <label>{t.date}</label>
              <p>{currentIncident.incidentDate || t.notAvailable}</p>
            </div>

            <div>
              <label>{t.status}</label>
              <p>{translateStatus(currentIncident.status)}</p>
            </div>

            <div className="incident-full">
              <label>{t.description}</label>
              <p>
                {currentIncident.description || t.notAvailable}
              </p>
            </div>
          </div>

          <div className="incident-actions">
            <button
              type="button"
              onClick={() => setSelectedIncident(null)}
            >
              {t.back}
            </button>

            <button
              type="button"
              className="incident-edit"
              onClick={() => handleEdit(currentIncident)}
            >
              {t.edit}
            </button>

            <button
              type="button"
              className="incident-delete"
              onClick={() => handleDelete(currentIncident.id)}
            >
              {t.delete}
            </button>

            <button
              type="button"
              onClick={() => handleExportPDF(currentIncident)}
            >
              {t.exportPDF}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="incidents-page"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="incidents-heading">
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <span>
          {t.total}: {incidents.length}
        </span>
      </div>

      <form className="incident-form" onSubmit={handleSubmit}>
        <h2>{editingId !== null ? t.edit : t.add}</h2>

        <div className="incident-grid">
          <div>
            <label>{t.incidentTitle}</label>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />

            {errors.title && (
              <small className="field-error">
                {errors.title}
              </small>
            )}
          </div>

          <div>
            <label>{t.asset}</label>

            <select
              name="assetId"
              value={form.assetId}
              onChange={handleChange}
              required
            >
              <option value="">{t.selectAsset}</option>

              {assets.map(asset => (
                <option key={asset.id} value={asset.id}>
                  {asset.assetName}
                </option>
              ))}
            </select>

            {errors.assetId && (
              <small className="field-error">
                {errors.assetId}
              </small>
            )}
          </div>

          <div>
            <label>{t.type}</label>

            <select
              name="incidentType"
              value={form.incidentType}
              onChange={handleChange}
            >
              {typeValues.map((value, index) => (
                <option key={value} value={value}>
                  {t.types[index]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>{t.severity}</label>

            <select
              name="severity"
              value={form.severity}
              onChange={handleChange}
            >
              {severityValues.map((value, index) => (
                <option key={value} value={value}>
                  {t.severities[index]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>{t.date}</label>

            <input
              type="date"
              name="incidentDate"
              value={form.incidentDate}
              onChange={handleChange}
              required
            />

            {errors.incidentDate && (
              <small className="field-error">
                {errors.incidentDate}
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
              {statusValues.map((value, index) => (
                <option key={value} value={value}>
                  {t.statuses[index]}
                </option>
              ))}
            </select>
          </div>

          <div className="incident-full">
            <label>{t.description}</label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="3"
            />
          </div>
        </div>

        <div className="incident-actions">
          <button type="submit">
            {editingId !== null ? t.save : t.add}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="incident-cancel"
              onClick={handleCancel}
            >
              {t.cancel}
            </button>
          )}
        </div>
      </form>

      <div className="incident-list">
        <div className="incident-list-heading">
          <h2>{t.records}</h2>

          <input
            placeholder={t.search}
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>

        <div className="incident-toolbar">
          <select
            value={severityFilter}
            onChange={event => setSeverityFilter(event.target.value)}
          >
            <option value="All">
              {t.filterSeverity}: {t.all}
            </option>

            {severityValues.map((value, index) => (
              <option key={value} value={value}>
                {t.severities[index]}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={event => setStatusFilter(event.target.value)}
          >
            <option value="All">
              {t.filterStatus}: {t.all}
            </option>

            {statusValues.map((value, index) => (
              <option key={value} value={value}>
                {t.statuses[index]}
              </option>
            ))}
          </select>

          <select
            value={assetFilter}
            onChange={event => setAssetFilter(event.target.value)}
          >
            <option value="All">
              {t.filterAsset}: {t.all}
            </option>

            {assets.map(asset => (
              <option key={asset.id} value={asset.id}>
                {asset.assetName}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={event => setSortBy(event.target.value)}
          >
            <option value="incidentDate">{t.sortDate}</option>
            <option value="title">{t.sortTitle}</option>
            <option value="severity">{t.sortSeverity}</option>
            <option value="status">{t.sortStatus}</option>
            <option value="assetName">{t.sortAsset}</option>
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

        <div className="incident-table-wrapper">
          <table className="incident-table">
            <thead>
              <tr>
                <th>{t.incidentTitle}</th>
                <th>{t.asset}</th>
                <th>{t.type}</th>
                <th>{t.severity}</th>
                <th>{t.date}</th>
                <th>{t.status}</th>
                <th>{t.actions}</th>
              </tr>
            </thead>

            <tbody>
              {paginatedIncidents.length > 0 ? (
                paginatedIncidents.map(item => (
                  <tr key={item.id}>
                    <td>{item.title}</td>
                    <td>{getAssetName(item.assetId)}</td>
                    <td>{translateType(item.incidentType)}</td>
                    <td>{translateSeverity(item.severity)}</td>
                    <td>{item.incidentDate}</td>
                    <td>{translateStatus(item.status)}</td>

                    <td>
                      <button
                        type="button"
                        onClick={() => setSelectedIncident(item)}
                      >
                        {t.details}
                      </button>

                      <button
                        type="button"
                        className="incident-edit"
                        onClick={() => handleEdit(item)}
                      >
                        {t.editButton}
                      </button>

                      <button
                        type="button"
                        className="incident-delete"
                        onClick={() => handleDelete(item.id)}
                      >
                        {t.delete}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">{t.noData}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="incident-pagination">
          <div className="incident-page-size">
            <label>{t.perPage}</label>

            <select
              value={itemsPerPage}
              onChange={event =>
                setItemsPerPage(Number(event.target.value))
              }
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          <span className="incident-page-info">
            {t.showing}{' '}
            {filteredIncidents.length === 0 ? 0 : startIndex + 1}
            {'–'}
            {Math.min(
              startIndex + itemsPerPage,
              filteredIncidents.length
            )}
            {' '}{t.results}
          </span>

          <div className="incident-page-buttons">
            <button
              type="button"
              disabled={safeCurrentPage <= 1}
              onClick={() =>
                setCurrentPage(page => page - 1)
              }
            >
              {t.previous}
            </button>

            <span>
              {t.page} {safeCurrentPage} {t.of} {totalPages}
            </span>

            <button
              type="button"
              disabled={safeCurrentPage >= totalPages}
              onClick={() =>
                setCurrentPage(page => page + 1)
              }
            >
              {t.next}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SecurityIncidents;