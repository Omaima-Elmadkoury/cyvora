import { useEffect, useMemo, useState } from 'react';
import { exportToCSV, exportToPDF } from '../utils/exportData';
import './Vulnerabilities.css';

const ASSETS_KEY = 'cyvora_assets';
const VULNERABILITIES_KEY = 'cyvora_vulnerabilities';

const emptyForm = {
  title: '',
  assetId: '',
  severity: 'Medium',
  discoveryDate: '',
  status: 'Open',
  description: ''
};

const severityValues = ['Low', 'Medium', 'High', 'Critical'];
const statusValues = ['Open', 'In Progress', 'Resolved'];

const labels = {
  en: {
    title: 'Vulnerabilities',
    subtitle: 'Identify and manage security weaknesses.',
    total: 'Total',
    edit: 'Edit Vulnerability',
    add: 'Add Vulnerability',
    name: 'Vulnerability Name',
    asset: 'Affected Asset',
    selectAsset: 'Select an asset',
    severity: 'Severity',
    date: 'Discovery Date',
    status: 'Status',
    description: 'Description',
    save: 'Save Changes',
    cancel: 'Cancel',
    inventory: 'Vulnerability Inventory',
    search: 'Search vulnerabilities...',
    actions: 'Actions',
    delete: 'Delete',
    details: 'Details',
    back: 'Back to List',
    exportCSV: 'Export CSV',
    exportPDF: 'Export PDF',
    noData: 'No vulnerabilities found.',
    invalidAsset: 'Please select a valid digital asset.',
    added: 'Vulnerability added successfully!',
    updated: 'Vulnerability updated successfully!',
    deleted: 'Vulnerability deleted successfully!',
    confirmDelete: 'Are you sure you want to delete this vulnerability?',
    unknown: 'Unknown Asset',
    requiredTitle: 'Vulnerability name is required.',
    invalidTitle: 'The name must contain at least 3 characters.',
    requiredDate: 'Discovery date is required.',
    invalidDate: 'Please enter a valid discovery date.',
    noAssets: 'No digital assets available. Add an asset first.',
    filterSeverity: 'Filter by severity',
    filterStatus: 'Filter by status',
    filterAsset: 'Filter by asset',
    all: 'All',
    sortBy: 'Sort by',
    sortTitle: 'Name',
    sortSeverity: 'Severity',
    sortDate: 'Discovery Date',
    sortStatus: 'Status',
    sortAsset: 'Asset',
    ascending: 'Ascending',
    descending: 'Descending',
    pageSize: 'Rows per page',
    page: 'Page',
    of: 'of',
    noDescription: 'No description provided.',
    severities: ['Low', 'Medium', 'High', 'Critical'],
    statuses: ['Open', 'In Progress', 'Resolved'],
    exportSuccess: 'Export completed successfully.',
    exportError: 'An error occurred during export.',
    previous: 'Previous',
    next: 'Next'
  },

  fr: {
    title: 'Vulnérabilités',
    subtitle: 'Identifiez et gérez les faiblesses de sécurité.',
    total: 'Total',
    edit: 'Modifier la vulnérabilité',
    add: 'Ajouter une vulnérabilité',
    name: 'Nom de la vulnérabilité',
    asset: 'Actif concerné',
    selectAsset: 'Sélectionner un actif',
    severity: 'Gravité',
    date: 'Date de découverte',
    status: 'Statut',
    description: 'Description',
    save: 'Enregistrer les modifications',
    cancel: 'Annuler',
    inventory: 'Inventaire des vulnérabilités',
    search: 'Rechercher des vulnérabilités...',
    actions: 'Actions',
    delete: 'Supprimer',
    details: 'Détails',
    back: 'Retour à la liste',
    exportCSV: 'Exporter CSV',
    exportPDF: 'Exporter PDF',
    noData: 'Aucune vulnérabilité trouvée.',
    invalidAsset: 'Veuillez sélectionner un actif numérique valide.',
    added: 'Vulnérabilité ajoutée avec succès !',
    updated: 'Vulnérabilité modifiée avec succès !',
    deleted: 'Vulnérabilité supprimée avec succès !',
    confirmDelete: 'Voulez-vous vraiment supprimer cette vulnérabilité ?',
    unknown: 'Actif inconnu',
    requiredTitle: 'Le nom de la vulnérabilité est obligatoire.',
    invalidTitle: 'Le nom doit contenir au moins 3 caractères.',
    requiredDate: 'La date de découverte est obligatoire.',
    invalidDate: 'Veuillez saisir une date valide.',
    noAssets: 'Aucun actif numérique disponible. Ajoutez d’abord un actif.',
    filterSeverity: 'Filtrer par gravité',
    filterStatus: 'Filtrer par statut',
    filterAsset: 'Filtrer par actif',
    all: 'Tous',
    sortBy: 'Trier par',
    sortTitle: 'Nom',
    sortSeverity: 'Gravité',
    sortDate: 'Date de découverte',
    sortStatus: 'Statut',
    sortAsset: 'Actif',
    ascending: 'Croissant',
    descending: 'Décroissant',
    pageSize: 'Lignes par page',
    page: 'Page',
    of: 'sur',
    noDescription: 'Aucune description fournie.',
    severities: ['Faible', 'Moyenne', 'Élevée', 'Critique'],
    statuses: ['Ouverte', 'En cours', 'Résolue'],
    exportSuccess: 'Exportation terminée avec succès.',
    exportError: 'Une erreur est survenue lors de l’exportation.',
    previous: 'Précédent',
    next: 'Suivant'
  },

  ar: {
    title: 'الثغرات الأمنية',
    subtitle: 'تحديد وإدارة نقاط الضعف الأمنية.',
    total: 'الإجمالي',
    edit: 'تعديل الثغرة',
    add: 'إضافة ثغرة',
    name: 'اسم الثغرة',
    asset: 'الأصل المتأثر',
    selectAsset: 'اختر أصلاً',
    severity: 'مستوى الخطورة',
    date: 'تاريخ الاكتشاف',
    status: 'الحالة',
    description: 'الوصف',
    save: 'حفظ التعديلات',
    cancel: 'إلغاء',
    inventory: 'قائمة الثغرات',
    search: 'البحث عن الثغرات...',
    actions: 'الإجراءات',
    delete: 'حذف',
    details: 'التفاصيل',
    back: 'العودة إلى القائمة',
    exportCSV: 'تصدير CSV',
    exportPDF: 'تصدير PDF',
    noData: 'لم يتم العثور على ثغرات.',
    invalidAsset: 'يرجى اختيار أصل رقمي صحيح.',
    added: 'تمت إضافة الثغرة بنجاح!',
    updated: 'تم تعديل الثغرة بنجاح!',
    deleted: 'تم حذف الثغرة بنجاح!',
    confirmDelete: 'هل تريد بالتأكيد حذف هذه الثغرة؟',
    unknown: 'أصل غير معروف',
    requiredTitle: 'اسم الثغرة مطلوب.',
    invalidTitle: 'يجب أن يحتوي الاسم على ثلاثة أحرف على الأقل.',
    requiredDate: 'تاريخ الاكتشاف مطلوب.',
    invalidDate: 'يرجى إدخال تاريخ صحيح.',
    noAssets: 'لا توجد أصول رقمية. أضف أصلاً أولاً.',
    filterSeverity: 'تصفية حسب الخطورة',
    filterStatus: 'تصفية حسب الحالة',
    filterAsset: 'تصفية حسب الأصل',
    all: 'الكل',
    sortBy: 'الترتيب حسب',
    sortTitle: 'الاسم',
    sortSeverity: 'الخطورة',
    sortDate: 'تاريخ الاكتشاف',
    sortStatus: 'الحالة',
    sortAsset: 'الأصل',
    ascending: 'تصاعدي',
    descending: 'تنازلي',
    pageSize: 'عدد الصفوف في الصفحة',
    page: 'الصفحة',
    of: 'من',
    noDescription: 'لا يوجد وصف.',
    severities: ['منخفض', 'متوسط', 'مرتفع', 'حرج'],
    statuses: ['مفتوحة', 'قيد المعالجة', 'تم الحل'],
    exportSuccess: 'تم التصدير بنجاح.',
    exportError: 'حدث خطأ أثناء التصدير.',
    previous: 'السابق',
    next: 'التالي'
  },

  es: {
    title: 'Vulnerabilidades',
    subtitle: 'Identifica y gestiona las debilidades de seguridad.',
    total: 'Total',
    edit: 'Editar vulnerabilidad',
    add: 'Añadir vulnerabilidad',
    name: 'Nombre de la vulnerabilidad',
    asset: 'Activo afectado',
    selectAsset: 'Seleccionar un activo',
    severity: 'Gravedad',
    date: 'Fecha de descubrimiento',
    status: 'Estado',
    description: 'Descripción',
    save: 'Guardar cambios',
    cancel: 'Cancelar',
    inventory: 'Inventario de vulnerabilidades',
    search: 'Buscar vulnerabilidades...',
    actions: 'Acciones',
    delete: 'Eliminar',
    details: 'Detalles',
    back: 'Volver a la lista',
    exportCSV: 'Exportar CSV',
    exportPDF: 'Exportar PDF',
    noData: 'No se encontraron vulnerabilidades.',
    invalidAsset: 'Selecciona un activo digital válido.',
    added: '¡Vulnerabilidad añadida correctamente!',
    updated: '¡Vulnerabilidad actualizada correctamente!',
    deleted: '¡Vulnerabilidad eliminada correctamente!',
    confirmDelete: '¿Estás seguro de que deseas eliminar esta vulnerabilidad?',
    unknown: 'Activo desconocido',
    requiredTitle: 'El nombre de la vulnerabilidad es obligatorio.',
    invalidTitle: 'El nombre debe contener al menos 3 caracteres.',
    requiredDate: 'La fecha de descubrimiento es obligatoria.',
    invalidDate: 'Introduce una fecha válida.',
    noAssets: 'No hay activos digitales disponibles. Añade primero un activo.',
    filterSeverity: 'Filtrar por gravedad',
    filterStatus: 'Filtrar por estado',
    filterAsset: 'Filtrar por activo',
    all: 'Todos',
    sortBy: 'Ordenar por',
    sortTitle: 'Nombre',
    sortSeverity: 'Gravedad',
    sortDate: 'Fecha de descubrimiento',
    sortStatus: 'Estado',
    sortAsset: 'Activo',
    ascending: 'Ascendente',
    descending: 'Descendente',
    pageSize: 'Filas por página',
    page: 'Página',
    of: 'de',
    noDescription: 'No se ha proporcionado ninguna descripción.',
    severities: ['Baja', 'Media', 'Alta', 'Crítica'],
    statuses: ['Abierta', 'En progreso', 'Resuelta'],
    exportSuccess: 'Exportación completada correctamente.',
    exportError: 'Se ha producido un error durante la exportación.',
    previous: 'Anterior',
    next: 'Siguiente'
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

function Vulnerabilities({ language = 'en' }) {
  const t = labels[language] || labels.en;
  const isRTL = language === 'ar';

  const [assets, setAssets] = useState(() =>
    readStorage(ASSETS_KEY)
  );

  const [vulnerabilities, setVulnerabilities] = useState(() =>
    readStorage(VULNERABILITIES_KEY)
  );

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [assetFilter, setAssetFilter] = useState('all');

  const [sortField, setSortField] = useState('discoveryDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    localStorage.setItem(
      VULNERABILITIES_KEY,
      JSON.stringify(vulnerabilities)
    );
  }, [vulnerabilities]);

  useEffect(() => {
    const refreshAssets = () => {
      setAssets(readStorage(ASSETS_KEY));
    };

    window.addEventListener('focus', refreshAssets);

    return () => {
      window.removeEventListener('focus', refreshAssets);
    };
  }, []);

  function getAssetName(assetId) {
    const asset = assets.find(
      item => String(item.id) === String(assetId)
    );

    return asset ? asset.assetName : t.unknown;
  }

  function getSeverityLabel(value) {
    const index = severityValues.indexOf(value);
    return index >= 0 ? t.severities[index] : value;
  }

  function getStatusLabel(value) {
    const index = statusValues.indexOf(value);
    return index >= 0 ? t.statuses[index] : value;
  }

  function validateField(name, value) {
    if (name === 'title') {
      if (!value.trim()) return t.requiredTitle;
      if (value.trim().length < 3) return t.invalidTitle;
    }

    if (name === 'assetId') {
      const validAsset = assets.some(
        asset => String(asset.id) === String(value)
      );

      if (!validAsset) return t.invalidAsset;
    }

    if (name === 'discoveryDate') {
      if (!value) return t.requiredDate;

      const date = new Date(`${value}T00:00:00`);

      if (Number.isNaN(date.getTime())) {
        return t.invalidDate;
      }
    }

    return '';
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

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {
      title: validateField('title', form.title),
      assetId: validateField('assetId', form.assetId),
      discoveryDate: validateField(
        'discoveryDate',
        form.discoveryDate
      )
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) return;

    if (editingId !== null) {
      setVulnerabilities(previous =>
        previous.map(item =>
          item.id === editingId
            ? {
                ...form,
                title: form.title.trim(),
                assetId: Number(form.assetId),
                id: editingId
              }
            : item
        )
      );

      alert(t.updated);
    } else {
      const newVulnerability = {
        ...form,
        title: form.title.trim(),
        assetId: Number(form.assetId),
        id: Date.now()
      };

      setVulnerabilities(previous => [
        ...previous,
        newVulnerability
      ]);

      alert(t.added);
    }

    resetForm();
    setSelectedId(null);
    setCurrentPage(1);
  }

  function handleEdit(item) {
    setForm({
      ...item,
      assetId: String(item.assetId)
    });

    setEditingId(item.id);
    setSelectedId(null);
    setErrors({});
  }

  function handleDelete(id) {
    if (!window.confirm(t.confirmDelete)) return;

    setVulnerabilities(previous =>
      previous.filter(item => item.id !== id)
    );

    if (selectedId === id) {
      setSelectedId(null);
    }

    if (editingId === id) {
      resetForm();
    }

    alert(t.deleted);
  }

  const filteredVulnerabilities = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = vulnerabilities.filter(item => {
      const assetName = getAssetName(item.assetId).toLowerCase();

      const matchesSearch =
        String(item.title || '').toLowerCase().includes(query) ||
        assetName.includes(query) ||
        String(item.severity || '').toLowerCase().includes(query) ||
        String(item.status || '').toLowerCase().includes(query) ||
        String(item.description || '').toLowerCase().includes(query);

      const matchesSeverity =
        severityFilter === 'all' ||
        item.severity === severityFilter;

      const matchesStatus =
        statusFilter === 'all' ||
        item.status === statusFilter;

      const matchesAsset =
        assetFilter === 'all' ||
        String(item.assetId) === assetFilter;

      return (
        matchesSearch &&
        matchesSeverity &&
        matchesStatus &&
        matchesAsset
      );
    });

    const severityOrder = {
      Low: 1,
      Medium: 2,
      High: 3,
      Critical: 4
    };

    result.sort((a, b) => {
      let first;
      let second;

      if (sortField === 'assetName') {
        first = getAssetName(a.assetId).toLowerCase();
        second = getAssetName(b.assetId).toLowerCase();
      } else if (sortField === 'severity') {
        first = severityOrder[a.severity] || 0;
        second = severityOrder[b.severity] || 0;
      } else {
        first = a[sortField] || '';
        second = b[sortField] || '';
      }

      let comparison;

      if (
        typeof first === 'number' &&
        typeof second === 'number'
      ) {
        comparison = first - second;
      } else {
        comparison = String(first).localeCompare(String(second));
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [
    vulnerabilities,
    search,
    severityFilter,
    statusFilter,
    assetFilter,
    sortField,
    sortDirection,
    assets,
    language
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    severityFilter,
    statusFilter,
    assetFilter,
    pageSize,
    sortField,
    sortDirection
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredVulnerabilities.length / pageSize)
  );

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedVulnerabilities = filteredVulnerabilities.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  function getExportRows(items) {
    return items.map(item => ({
      title: item.title,
      assetName: getAssetName(item.assetId),
      severity: getSeverityLabel(item.severity),
      discoveryDate: item.discoveryDate,
      status: getStatusLabel(item.status),
      description: item.description || t.noDescription
    }));
  }

  const exportColumns = [
    { header: t.name, dataKey: 'title' },
    { header: t.asset, dataKey: 'assetName' },
    { header: t.severity, dataKey: 'severity' },
    { header: t.date, dataKey: 'discoveryDate' },
    { header: t.status, dataKey: 'status' },
    { header: t.description, dataKey: 'description' }
  ];

  function handleExportCSV() {
    if (filteredVulnerabilities.length === 0) {
      alert(t.noData);
      return;
    }

    try {
      exportToCSV(
        getExportRows(filteredVulnerabilities),
        exportColumns,
        'cyvora-vulnerabilities'
      );

      alert(t.exportSuccess);
    } catch (error) {
      console.error('CYVORA vulnerability CSV export error:', error);
      alert(t.exportError);
    }
  }

  function handleExportPDF(item) {
    try {
      exportToPDF(
        getExportRows([item]),
        exportColumns,
        `${t.title} - ${item.title}`,
        `vulnerability-${item.id}`
      );

      alert(t.exportSuccess);
    } catch (error) {
      console.error('CYVORA vulnerability PDF export error:', error);
      alert(t.exportError);
    }
  }

  const selectedVulnerability = vulnerabilities.find(
    item => item.id === selectedId
  );

  if (selectedId !== null && selectedVulnerability) {
    const item = selectedVulnerability;

    return (
      <section
        className="vulnerabilities-page"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="vulnerability-heading">
          <div>
            <h1>{t.details}</h1>
            <p>{item.title}</p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedId(null)}
          >
            {t.back}
          </button>
        </div>

        <div className="vulnerability-list">
          <h2>{item.title}</h2>

          <div className="vulnerability-grid">
            <div>
              <label>{t.asset}</label>
              <p>{getAssetName(item.assetId)}</p>
            </div>

            <div>
              <label>{t.severity}</label>
              <p>{getSeverityLabel(item.severity)}</p>
            </div>

            <div>
              <label>{t.date}</label>
              <p>{item.discoveryDate}</p>
            </div>

            <div>
              <label>{t.status}</label>
              <p>{getStatusLabel(item.status)}</p>
            </div>

            <div className="vulnerability-full">
              <label>{t.description}</label>
              <p>{item.description || t.noDescription}</p>
            </div>
          </div>

          <div className="vulnerability-actions">
            <button
              type="button"
              onClick={() => handleEdit(item)}
            >
              {t.edit}
            </button>

            <button
              type="button"
              onClick={() => handleExportPDF(item)}
            >
              {t.exportPDF}
            </button>

            <button
              type="button"
              className="vulnerability-delete"
              onClick={() => handleDelete(item.id)}
            >
              {t.delete}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="vulnerabilities-page"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="vulnerability-heading">
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <span>
          {t.total}: {vulnerabilities.length}
        </span>
      </div>

      <form
        className="vulnerability-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <h2>{editingId !== null ? t.edit : t.add}</h2>

        <div className="vulnerability-grid">
          <div>
            <label>{t.name}</label>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              minLength={3}
            />

            {errors.title && (
              <small className="field-error">{errors.title}</small>
            )}
          </div>

          <div>
            <label>{t.asset}</label>

            <select
              name="assetId"
              value={form.assetId}
              onChange={handleChange}
            >
              <option value="">{t.selectAsset}</option>

              {assets.map(asset => (
                <option key={asset.id} value={asset.id}>
                  {asset.assetName}
                </option>
              ))}
            </select>

            {errors.assetId && (
              <small className="field-error">{errors.assetId}</small>
            )}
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
              name="discoveryDate"
              value={form.discoveryDate}
              onChange={handleChange}
            />

            {errors.discoveryDate && (
              <small className="field-error">
                {errors.discoveryDate}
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

          <div className="vulnerability-full">
            <label>{t.description}</label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="3"
              placeholder={t.description}
            />
          </div>
        </div>

        <div className="vulnerability-actions">
          <button type="submit">
            {editingId !== null ? t.save : t.add}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="vulnerability-cancel"
              onClick={resetForm}
            >
              {t.cancel}
            </button>
          )}
        </div>

        {assets.length === 0 && (
          <p className="field-error">{t.noAssets}</p>
        )}
      </form>

      <div className="vulnerability-list">
        <div className="vulnerability-list-heading">
          <h2>{t.inventory}</h2>

          <input
            placeholder={t.search}
            value={search}
            onChange={event => setSearch(event.target.value)}
          />

          <button
            type="button"
            onClick={handleExportCSV}
          >
            {t.exportCSV}
          </button>
        </div>

        <div className="vulnerability-toolbar">
          <select
            value={severityFilter}
            onChange={event => setSeverityFilter(event.target.value)}
          >
            <option value="all">{t.filterSeverity}: {t.all}</option>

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
            <option value="all">{t.filterStatus}: {t.all}</option>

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
            <option value="all">{t.filterAsset}: {t.all}</option>

            {assets.map(asset => (
              <option key={asset.id} value={String(asset.id)}>
                {asset.assetName}
              </option>
            ))}
          </select>

          <select
            value={sortField}
            onChange={event => setSortField(event.target.value)}
          >
            <option value="title">{t.sortBy}: {t.sortTitle}</option>
            <option value="severity">{t.sortSeverity}</option>
            <option value="discoveryDate">{t.sortDate}</option>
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
        </div>

        <div className="vulnerability-table-wrapper">
          <table className="vulnerability-table">
            <thead>
              <tr>
                <th>{t.name}</th>
                <th>{t.asset}</th>
                <th>{t.severity}</th>
                <th>{t.date}</th>
                <th>{t.status}</th>
                <th>{t.actions}</th>
              </tr>
            </thead>

            <tbody>
              {paginatedVulnerabilities.length > 0 ? (
                paginatedVulnerabilities.map(item => (
                  <tr key={item.id}>
                    <td>{item.title}</td>

                    <td>{getAssetName(item.assetId)}</td>

                    <td>{getSeverityLabel(item.severity)}</td>

                    <td>{item.discoveryDate}</td>

                    <td>{getStatusLabel(item.status)}</td>

                    <td>
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                      >
                        {t.details}
                      </button>

                      <button
                        type="button"
                        className="vulnerability-edit"
                        onClick={() => handleEdit(item)}
                      >
                        {t.edit}
                      </button>

                      <button
                        type="button"
                        className="vulnerability-delete"
                        onClick={() => handleDelete(item.id)}
                      >
                        {t.delete}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">{t.noData}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="vulnerability-pagination">
          <label>{t.pageSize}</label>

          <select
            value={pageSize}
            onChange={event => setPageSize(Number(event.target.value))}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>

          <span>
            {t.page} {currentPage} {t.of} {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => setCurrentPage(previous => previous - 1)}
          >
            {t.previous}
          </button>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage(previous => previous + 1)}
          >
            {t.next}
          </button>
        </div>
      </div>
    </section>
  );
}

export default Vulnerabilities;