import { useEffect, useMemo, useState } from 'react';
import { exportToCSV, exportToPDF } from '../utils/exportData';
import './RemediationActions.css';

const STORAGE_KEY = 'cyvora_actions';
const VULNERABILITIES_KEY = 'cyvora_vulnerabilities';

const statusValues = ['Pending', 'In Progress', 'Completed'];

const initialForm = {
  title: '',
  vulnerabilityId: '',
  assignedTo: '',
  dueDate: '',
  status: 'Pending',
  description: ''
};

const translations = {
  en: {
    title: 'Remediation Actions',
    subtitle: 'Track and manage cybersecurity corrective actions.',
    add: 'Add Action',
    edit: 'Edit Action',
    save: 'Save',
    cancel: 'Cancel',
    update: 'Update',
    delete: 'Delete',
    details: 'Details',
    back: 'Back to Actions',
    exportCSV: 'Export CSV',
    exportPDF: 'Export PDF',
    search: 'Search actions...',
    actionTitle: 'Action Title',
    vulnerability: 'Vulnerability',
    assignedTo: 'Assigned To',
    dueDate: 'Due Date',
    status: 'Status',
    description: 'Description',
    actions: 'Actions',
    allStatuses: 'All Statuses',
    allVulnerabilities: 'All Vulnerabilities',
    sortBy: 'Sort By',
    direction: 'Direction',
    ascending: 'Ascending',
    descending: 'Descending',
    pageSize: 'Rows per page',
    previous: 'Previous',
    next: 'Next',
    page: 'Page',
    of: 'of',
    noActions: 'No remediation actions found.',
    noVulnerabilities: 'No vulnerabilities available. Add a vulnerability first.',
    selectVulnerability: 'Select a vulnerability',
    required: 'This field is required.',
    invalidVulnerability: 'The selected vulnerability no longer exists.',
    confirmDelete: 'Are you sure you want to delete this action?',
    pending: 'Pending',
    inProgress: 'In Progress',
    completed: 'Completed',
    reset: 'Reset',
    unknown: 'Unknown',
    titleSort: 'Title',
    dateSort: 'Due Date',
    assigneeSort: 'Assigned To',
    statusSort: 'Status',
    successAdd: 'Action added successfully.',
    successUpdate: 'Action updated successfully.',
    successDelete: 'Action deleted successfully.',
    noData: 'No data available to export.',
    exportSuccess: 'Export completed successfully.',
    exportError: 'An error occurred during export.',
    noDescription: 'No description provided.',
    invalidTitle: 'Title must contain at least 3 characters.',
    invalidAssignee: 'Assigned To must contain at least 2 characters.'
  },

  fr: {
    title: 'Actions correctives',
    subtitle: 'Suivez et gérez les actions correctives de cybersécurité.',
    add: 'Ajouter une action',
    edit: 'Modifier l’action',
    save: 'Enregistrer',
    cancel: 'Annuler',
    update: 'Mettre à jour',
    delete: 'Supprimer',
    details: 'Détails',
    back: 'Retour aux actions',
    exportCSV: 'Exporter CSV',
    exportPDF: 'Exporter PDF',
    search: 'Rechercher des actions...',
    actionTitle: 'Titre de l’action',
    vulnerability: 'Vulnérabilité',
    assignedTo: 'Assigné à',
    dueDate: 'Date limite',
    status: 'Statut',
    description: 'Description',
    actions: 'Actions',
    allStatuses: 'Tous les statuts',
    allVulnerabilities: 'Toutes les vulnérabilités',
    sortBy: 'Trier par',
    direction: 'Ordre',
    ascending: 'Croissant',
    descending: 'Décroissant',
    pageSize: 'Lignes par page',
    previous: 'Précédent',
    next: 'Suivant',
    page: 'Page',
    of: 'sur',
    noActions: 'Aucune action corrective trouvée.',
    noVulnerabilities: 'Aucune vulnérabilité disponible. Ajoutez-en une d’abord.',
    selectVulnerability: 'Sélectionner une vulnérabilité',
    required: 'Ce champ est obligatoire.',
    invalidVulnerability: 'La vulnérabilité sélectionnée n’existe plus.',
    confirmDelete: 'Voulez-vous vraiment supprimer cette action ?',
    pending: 'En attente',
    inProgress: 'En cours',
    completed: 'Terminée',
    reset: 'Réinitialiser',
    unknown: 'Inconnue',
    titleSort: 'Titre',
    dateSort: 'Date limite',
    assigneeSort: 'Assigné à',
    statusSort: 'Statut',
    successAdd: 'Action ajoutée avec succès.',
    successUpdate: 'Action modifiée avec succès.',
    successDelete: 'Action supprimée avec succès.',
    noData: 'Aucune donnée disponible.',
    exportSuccess: 'Exportation terminée avec succès.',
    exportError: 'Une erreur est survenue lors de l’exportation.',
    noDescription: 'Aucune description fournie.',
    invalidTitle: 'Le titre doit contenir au moins 3 caractères.',
    invalidAssignee: 'Le nom du responsable doit contenir au moins 2 caractères.'
  },

  es: {
    title: 'Acciones de remediación',
    subtitle: 'Realiza un seguimiento y gestiona las acciones correctivas de ciberseguridad.',
    add: 'Añadir acción',
    edit: 'Editar acción',
    save: 'Guardar',
    cancel: 'Cancelar',
    update: 'Actualizar',
    delete: 'Eliminar',
    details: 'Detalles',
    back: 'Volver a las acciones',
    exportCSV: 'Exportar CSV',
    exportPDF: 'Exportar PDF',
    search: 'Buscar acciones...',
    actionTitle: 'Título de la acción',
    vulnerability: 'Vulnerabilidad',
    assignedTo: 'Responsable',
    dueDate: 'Fecha límite',
    status: 'Estado',
    description: 'Descripción',
    actions: 'Acciones',
    allStatuses: 'Todos los estados',
    allVulnerabilities: 'Todas las vulnerabilidades',
    sortBy: 'Ordenar por',
    direction: 'Dirección',
    ascending: 'Ascendente',
    descending: 'Descendente',
    pageSize: 'Filas por página',
    previous: 'Anterior',
    next: 'Siguiente',
    page: 'Página',
    of: 'de',
    noActions: 'No se encontraron acciones de remediación.',
    noVulnerabilities: 'No hay vulnerabilidades disponibles. Añade una primero.',
    selectVulnerability: 'Selecciona una vulnerabilidad',
    required: 'Este campo es obligatorio.',
    invalidVulnerability: 'La vulnerabilidad seleccionada ya no existe.',
    confirmDelete: '¿Estás seguro de que deseas eliminar esta acción?',
    pending: 'Pendiente',
    inProgress: 'En curso',
    completed: 'Completada',
    reset: 'Restablecer',
    unknown: 'Desconocida',
    titleSort: 'Título',
    dateSort: 'Fecha límite',
    assigneeSort: 'Responsable',
    statusSort: 'Estado',
    successAdd: 'La acción se ha añadido correctamente.',
    successUpdate: 'La acción se ha actualizado correctamente.',
    successDelete: 'La acción se ha eliminado correctamente.',
    noData: 'No hay datos disponibles para exportar.',
    exportSuccess: 'La exportación se ha completado correctamente.',
    exportError: 'Se ha producido un error durante la exportación.',
    noDescription: 'No se ha proporcionado ninguna descripción.',
    invalidTitle: 'El título debe contener al menos 3 caracteres.',
    invalidAssignee: 'El nombre del responsable debe contener al menos 2 caracteres.'
  },

  ar: {
    title: 'إجراءات المعالجة',
    subtitle: 'تتبع وإدارة الإجراءات التصحيحية للأمن السيبراني.',
    add: 'إضافة إجراء',
    edit: 'تعديل الإجراء',
    save: 'حفظ',
    cancel: 'إلغاء',
    update: 'تحديث',
    delete: 'حذف',
    details: 'التفاصيل',
    back: 'العودة إلى الإجراءات',
    exportCSV: 'تصدير CSV',
    exportPDF: 'تصدير PDF',
    search: 'البحث عن إجراء...',
    actionTitle: 'عنوان الإجراء',
    vulnerability: 'الثغرة الأمنية',
    assignedTo: 'المسؤول عن التنفيذ',
    dueDate: 'تاريخ الاستحقاق',
    status: 'الحالة',
    description: 'الوصف',
    actions: 'الإجراءات',
    allStatuses: 'جميع الحالات',
    allVulnerabilities: 'جميع الثغرات',
    sortBy: 'ترتيب حسب',
    direction: 'الاتجاه',
    ascending: 'تصاعدي',
    descending: 'تنازلي',
    pageSize: 'عدد الصفوف',
    previous: 'السابق',
    next: 'التالي',
    page: 'الصفحة',
    of: 'من',
    noActions: 'لم يتم العثور على إجراءات معالجة.',
    noVulnerabilities: 'لا توجد ثغرات. أضيفي ثغرة أولاً.',
    selectVulnerability: 'اختاري الثغرة الأمنية',
    required: 'هذا الحقل مطلوب.',
    invalidVulnerability: 'الثغرة الأمنية المختارة لم تعد موجودة.',
    confirmDelete: 'هل أنت متأكدة من حذف هذا الإجراء؟',
    pending: 'قيد الانتظار',
    inProgress: 'قيد التنفيذ',
    completed: 'مكتمل',
    reset: 'إعادة ضبط',
    unknown: 'غير معروفة',
    titleSort: 'العنوان',
    dateSort: 'تاريخ الاستحقاق',
    assigneeSort: 'المسؤول',
    statusSort: 'الحالة',
    successAdd: 'تمت إضافة الإجراء بنجاح.',
    successUpdate: 'تم تحديث الإجراء بنجاح.',
    successDelete: 'تم حذف الإجراء بنجاح.',
    noData: 'لا توجد بيانات متاحة للتصدير.',
    exportSuccess: 'تم التصدير بنجاح.',
    exportError: 'حدث خطأ أثناء التصدير.',
    noDescription: 'لا يوجد وصف.',
    invalidTitle: 'يجب أن يحتوي العنوان على ثلاثة أحرف على الأقل.',
    invalidAssignee: 'يجب أن يحتوي اسم المسؤول على حرفين على الأقل.'
  }
};

function readStorage(key) {
  try {
    const saved = localStorage.getItem(key);

    if (!saved) return [];

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function RemediationActions({ language = 'fr' }) {
  const t = translations[language] || translations.fr;
  const isRTL = language === 'ar';

  const [actions, setActions] = useState(() =>
    readStorage(STORAGE_KEY)
  );

  const [vulnerabilities, setVulnerabilities] = useState(() =>
    readStorage(VULNERABILITIES_KEY)
  );

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedAction, setSelectedAction] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [vulnerabilityFilter, setVulnerabilityFilter] = useState('All');

  const [sortBy, setSortBy] = useState('dueDate');
  const [sortDirection, setSortDirection] = useState('asc');

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(actions));
  }, [actions]);

  useEffect(() => {
    const refreshVulnerabilities = () => {
      setVulnerabilities(readStorage(VULNERABILITIES_KEY));
    };

    window.addEventListener('focus', refreshVulnerabilities);

    return () => {
      window.removeEventListener('focus', refreshVulnerabilities);
    };
  }, []);

  const getVulnerabilityName = (id) => {
    const vulnerability = vulnerabilities.find(
      (item) => String(item.id) === String(id)
    );

    return vulnerability ? vulnerability.title : t.unknown;
  };

  const validateField = (name, value) => {
    if (name === 'title') {
      if (!value.trim()) return t.required;
      if (value.trim().length < 3) return t.invalidTitle;
    }

    if (name === 'vulnerabilityId') {
      if (!value) return t.required;

      const exists = vulnerabilities.some(
        (item) => String(item.id) === String(value)
      );

      if (!exists) return t.invalidVulnerability;
    }

    if (name === 'assignedTo') {
      if (!value.trim()) return t.required;
      if (value.trim().length < 2) return t.invalidAssignee;
    }

    if (name === 'dueDate') {
      if (!value) return t.required;

      const date = new Date(`${value}T00:00:00`);

      if (Number.isNaN(date.getTime())) {
        return t.required;
      }
    }

    return '';
  };

  const validateForm = () => {
    const newErrors = {};

    ['title', 'vulnerabilityId', 'assignedTo', 'dueDate'].forEach(
      (field) => {
        const error = validateField(field, form[field] || '');

        if (error) {
          newErrors[field] = error;
        }
      }
    );

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const filteredActions = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return actions
      .filter((action) => {
        const vulnerabilityName = getVulnerabilityName(
          action.vulnerabilityId
        );

        const matchesSearch = [
          action.title,
          action.assignedTo,
          action.status,
          action.dueDate,
          action.description,
          vulnerabilityName
        ].some((value) =>
          String(value || '').toLowerCase().includes(normalizedSearch)
        );

        const matchesStatus =
          statusFilter === 'All' || action.status === statusFilter;

        const matchesVulnerability =
          vulnerabilityFilter === 'All' ||
          String(action.vulnerabilityId) === vulnerabilityFilter;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesVulnerability
        );
      })
      .sort((a, b) => {
        let valueA = a[sortBy] || '';
        let valueB = b[sortBy] || '';

        if (sortBy === 'status') {
          valueA = statusValues.indexOf(a.status);
          valueB = statusValues.indexOf(b.status);
        } else {
          valueA = String(valueA).toLowerCase();
          valueB = String(valueB).toLowerCase();
        }

        let result = 0;

        if (valueA < valueB) result = -1;
        else if (valueA > valueB) result = 1;

        return sortDirection === 'asc' ? result : -result;
      });
  }, [
    actions,
    searchTerm,
    statusFilter,
    vulnerabilityFilter,
    sortBy,
    sortDirection,
    vulnerabilities,
    language
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredActions.length / pageSize)
  );

  const currentActions = filteredActions.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchTerm,
    statusFilter,
    vulnerabilityFilter,
    sortBy,
    sortDirection,
    pageSize
  ]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const openAddForm = () => {
    setForm(initialForm);
    setErrors({});
    setEditingId(null);
    setSelectedAction(null);
    setShowForm(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: validateField(name, value)
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    if (editingId !== null) {
      setActions((previous) =>
        previous.map((action) =>
          action.id === editingId
            ? { ...form, id: editingId }
            : action
        )
      );

      alert(t.successUpdate);
    } else {
      const newAction = {
        ...form,
        id: Date.now()
      };

      setActions((previous) => [...previous, newAction]);

      alert(t.successAdd);
    }

    setForm(initialForm);
    setErrors({});
    setEditingId(null);
    setShowForm(false);
    setSelectedAction(null);
    setCurrentPage(1);
  };

  const handleEdit = (action) => {
    setForm({
      title: action.title || '',
      vulnerabilityId: String(action.vulnerabilityId || ''),
      assignedTo: action.assignedTo || '',
      dueDate: action.dueDate || '',
      status: statusValues.includes(action.status)
        ? action.status
        : 'Pending',
      description: action.description || ''
    });

    setErrors({});
    setEditingId(action.id);
    setSelectedAction(null);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm(t.confirmDelete)) {
      setActions((previous) =>
        previous.filter((action) => action.id !== id)
      );

      if (selectedAction && selectedAction.id === id) {
        setSelectedAction(null);
      }

      alert(t.successDelete);
    }
  };

  const getStatusLabel = (status) => {
    if (status === 'Pending') return t.pending;
    if (status === 'In Progress') return t.inProgress;
    if (status === 'Completed') return t.completed;

    return status;
  };

  const handleExportCSV = () => {
    if (filteredActions.length === 0) {
      alert(t.noData);
      return;
    }

    const data = filteredActions.map((action) => ({
      ...action,
      vulnerabilityName: getVulnerabilityName(action.vulnerabilityId),
      status: getStatusLabel(action.status)
    }));

    const columns = [
      { header: t.actionTitle, dataKey: 'title' },
      { header: t.vulnerability, dataKey: 'vulnerabilityName' },
      { header: t.assignedTo, dataKey: 'assignedTo' },
      { header: t.dueDate, dataKey: 'dueDate' },
      { header: t.status, dataKey: 'status' },
      { header: t.description, dataKey: 'description' }
    ];

    try {
      exportToCSV(data, columns, 'remediation-actions');
      alert(t.exportSuccess);
    } catch (error) {
      console.error('CYVORA CSV export error:', error);
      alert(t.exportError);
    }
  };

  const handleExportPDF = (action) => {
    const data = [{
      ...action,
      vulnerabilityName: getVulnerabilityName(action.vulnerabilityId),
      status: getStatusLabel(action.status)
    }];

    const columns = [
      { header: t.actionTitle, dataKey: 'title' },
      { header: t.vulnerability, dataKey: 'vulnerabilityName' },
      { header: t.assignedTo, dataKey: 'assignedTo' },
      { header: t.dueDate, dataKey: 'dueDate' },
      { header: t.status, dataKey: 'status' },
      { header: t.description, dataKey: 'description' }
    ];

    try {
      exportToPDF(
        data,
        columns,
        t.details,
        `remediation-action-${action.id}`
      );

      alert(t.exportSuccess);
    } catch (error) {
      console.error('CYVORA PDF export error:', error);
      alert(t.exportError);
    }
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setVulnerabilityFilter('All');
    setSortBy('dueDate');
    setSortDirection('asc');
    setCurrentPage(1);
  };

  if (selectedAction) {
    return (
      <div
        className="remediation-container"
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="remediation-header">
          <div>
            <h1>{t.details}</h1>
            <p>{selectedAction.title}</p>
          </div>

          <button
            type="button"
            className="remediation-add-button"
            onClick={() => setSelectedAction(null)}
          >
            {t.back}
          </button>
        </div>

        <div className="remediation-form">
          <div className="remediation-form-grid">
            <div className="remediation-field">
              <label>{t.actionTitle}</label>
              <p>{selectedAction.title}</p>
            </div>

            <div className="remediation-field">
              <label>{t.vulnerability}</label>
              <p>
                {getVulnerabilityName(selectedAction.vulnerabilityId)}
              </p>
            </div>

            <div className="remediation-field">
              <label>{t.assignedTo}</label>
              <p>{selectedAction.assignedTo}</p>
            </div>

            <div className="remediation-field">
              <label>{t.dueDate}</label>
              <p>{selectedAction.dueDate}</p>
            </div>

            <div className="remediation-field">
              <label>{t.status}</label>
              <p>{getStatusLabel(selectedAction.status)}</p>
            </div>

            <div className="remediation-field">
              <label>{t.description}</label>
              <p>
                {selectedAction.description || t.noDescription}
              </p>
            </div>
          </div>

          <div className="remediation-form-buttons">
            <button
              type="button"
              className="remediation-save-button"
              onClick={() => handleExportPDF(selectedAction)}
            >
              {t.exportPDF}
            </button>

            <button
              type="button"
              className="remediation-save-button"
              onClick={() => handleEdit(selectedAction)}
            >
              {t.edit}
            </button>

            <button
              type="button"
              className="remediation-cancel-button"
              onClick={() => handleDelete(selectedAction.id)}
            >
              {t.delete}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="remediation-container"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="remediation-header">
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <button
          type="button"
          className="remediation-add-button"
          onClick={openAddForm}
        >
          + {t.add}
        </button>
      </div>

      {showForm && (
        <form className="remediation-form" onSubmit={handleSubmit}>
          <h2>{editingId !== null ? t.edit : t.add}</h2>

          <div className="remediation-form-grid">
            <div className="remediation-field">
              <label>{t.actionTitle}</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                minLength={3}
              />
              {errors.title && (
                <small className="validation-error">{errors.title}</small>
              )}
            </div>

            <div className="remediation-field">
              <label>{t.vulnerability}</label>
              <select
                name="vulnerabilityId"
                value={form.vulnerabilityId}
                onChange={handleChange}
                required
              >
                <option value="">{t.selectVulnerability}</option>

                {vulnerabilities.map((vulnerability) => (
                  <option
                    key={vulnerability.id}
                    value={vulnerability.id}
                  >
                    {vulnerability.title}
                  </option>
                ))}
              </select>
              {errors.vulnerabilityId && (
                <small className="validation-error">
                  {errors.vulnerabilityId}
                </small>
              )}
            </div>

            <div className="remediation-field">
              <label>{t.assignedTo}</label>
              <input
                type="text"
                name="assignedTo"
                value={form.assignedTo}
                onChange={handleChange}
                required
                minLength={2}
              />
              {errors.assignedTo && (
                <small className="validation-error">
                  {errors.assignedTo}
                </small>
              )}
            </div>

            <div className="remediation-field">
              <label>{t.dueDate}</label>
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                required
              />
              {errors.dueDate && (
                <small className="validation-error">{errors.dueDate}</small>
              )}
            </div>

            <div className="remediation-field">
              <label>{t.status}</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                {statusValues.map((status) => (
                  <option key={status} value={status}>
                    {getStatusLabel(status)}
                  </option>
                ))}
              </select>
            </div>

            <div className="remediation-field">
              <label>{t.description}</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="3"
              />
            </div>
          </div>

          <div className="remediation-form-buttons">
            <button type="submit" className="remediation-save-button">
              {editingId !== null ? t.update : t.save}
            </button>

            <button
              type="button"
              className="remediation-cancel-button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setForm(initialForm);
                setErrors({});
              }}
            >
              {t.cancel}
            </button>
          </div>
        </form>
      )}

      <div className="remediation-toolbar">
        <input
          type="text"
          className="remediation-search"
          placeholder={t.search}
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">{t.allStatuses}</option>

          {statusValues.map((status) => (
            <option key={status} value={status}>
              {getStatusLabel(status)}
            </option>
          ))}
        </select>

        <select
          value={vulnerabilityFilter}
          onChange={(event) => setVulnerabilityFilter(event.target.value)}
        >
          <option value="All">{t.allVulnerabilities}</option>

          {vulnerabilities.map((vulnerability) => (
            <option
              key={vulnerability.id}
              value={String(vulnerability.id)}
            >
              {vulnerability.title}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="title">{t.titleSort}</option>
          <option value="dueDate">{t.dateSort}</option>
          <option value="assignedTo">{t.assigneeSort}</option>
          <option value="status">{t.statusSort}</option>
        </select>

        <select
          value={sortDirection}
          onChange={(event) => setSortDirection(event.target.value)}
        >
          <option value="asc">{t.ascending}</option>
          <option value="desc">{t.descending}</option>
        </select>

        <button
          type="button"
          className="remediation-reset-button"
          onClick={resetFilters}
        >
          {t.reset}
        </button>

        <button
          type="button"
          className="remediation-reset-button"
          onClick={handleExportCSV}
        >
          {t.exportCSV}
        </button>
      </div>

      <div className="remediation-table-wrapper">
        <table className="remediation-table">
          <thead>
            <tr>
              <th>{t.actionTitle}</th>
              <th>{t.vulnerability}</th>
              <th>{t.assignedTo}</th>
              <th>{t.dueDate}</th>
              <th>{t.status}</th>
              <th>{t.actions}</th>
            </tr>
          </thead>

          <tbody>
            {currentActions.length > 0 ? (
              currentActions.map((action) => (
                <tr key={action.id}>
                  <td>{action.title}</td>

                  <td>
                    {getVulnerabilityName(action.vulnerabilityId)}
                  </td>

                  <td>{action.assignedTo}</td>
                  <td>{action.dueDate}</td>

                  <td>
                    <span
                      className={`remediation-status ${
                        action.status === 'Completed'
                          ? 'completed'
                          : action.status === 'In Progress'
                          ? 'in-progress'
                          : 'pending'
                      }`}
                    >
                      {getStatusLabel(action.status)}
                    </span>
                  </td>

                  <td>
                    <div className="remediation-row-buttons">
                      <button
                        type="button"
                        onClick={() => setSelectedAction(action)}
                      >
                        {t.details}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleEdit(action)}
                      >
                        {t.edit}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(action.id)}
                      >
                        {t.delete}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="remediation-empty">
                  {t.noActions}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="remediation-pagination">
        <div className="remediation-page-size">
          <label>{t.pageSize}</label>

          <select
            value={pageSize}
            onChange={(event) => setPageSize(Number(event.target.value))}
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
        </div>

        <div className="remediation-page-info">
          {t.page} {currentPage} {t.of} {totalPages}
        </div>

        <div className="remediation-page-buttons">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => page - 1)}
          >
            {t.previous}
          </button>

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
          >
            {t.next}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RemediationActions;