import { useEffect, useState } from 'react';
import { exportToPDF } from '../utils/exportData';
import './DigitalAssets.css';

const initialAssets = [
  {
    id: 1,
    assetName: 'Main Server',
    assetType: 'Server',
    ipAddress: '192.168.1.10',
    operatingSystem: 'Linux',
    criticality: 'High',
    status: 'Active',
    description: 'Main company server'
  },
  {
    id: 2,
    assetName: 'HR Database',
    assetType: 'Database',
    ipAddress: '192.168.1.20',
    operatingSystem: 'Windows',
    criticality: 'Critical',
    status: 'Active',
    description: 'Human resources database'
  }
];

const emptyForm = {
  assetName: '',
  assetType: 'Server',
  ipAddress: '',
  operatingSystem: '',
  criticality: 'Medium',
  status: 'Active',
  description: ''
};

const labels = {
  en: {
    title: 'Digital Assets',
    subtitle: "Manage and monitor your organization's digital assets.",
    total: 'Total',
    edit: 'Edit Asset',
    editButton: 'Edit',
    addNew: 'Add New Asset',
    name: 'Asset Name',
    type: 'Asset Type',
    ip: 'IP Address',
    os: 'Operating System',
    criticality: 'Criticality',
    status: 'Status',
    description: 'Description',
    save: 'Save Changes',
    add: 'Add Asset',
    cancel: 'Cancel',
    inventory: 'Assets Inventory',
    search: 'Search by name, type, IP or OS...',
    actions: 'Actions',
    delete: 'Delete',
    noAssets: 'No assets found.',
    invalidIP: 'Please enter a valid IPv4 address.',
    updated: 'Asset updated successfully!',
    added: 'Asset added successfully!',
    deleted: 'Asset deleted successfully!',
    confirmDelete: 'Are you sure you want to delete this asset?',
    filterType: 'Filter by type',
    filterCriticality: 'Filter by criticality',
    filterStatus: 'Filter by status',
    all: 'All',
    sortBy: 'Sort by',
    sortName: 'Name',
    sortType: 'Type',
    sortIP: 'IP Address',
    sortCriticality: 'Criticality',
    sortStatus: 'Status',
    ascending: 'Ascending',
    descending: 'Descending',
    rowsPerPage: 'Rows per page',
    page: 'Page',
    of: 'of',
    previous: 'Previous',
    next: 'Next',
    details: 'Details',
    back: 'Back to Inventory',
    exportPDF: 'Export PDF',
    noDescription: 'No description available.',
    nameRequired: 'Asset name is required.',
    osRequired: 'Operating system is required.',
    exportError: 'PDF export failed.',
    exampleName: 'Example: Main Server',
    osPlaceholder: 'Linux / Windows',
    types: ['Server', 'Computer', 'Database', 'Application', 'Network Device'],
    statuses: ['Active', 'Inactive', 'Under Maintenance'],
    levels: ['Low', 'Medium', 'High', 'Critical']
  },

  fr: {
    title: 'Actifs numériques',
    subtitle: 'Gérez et surveillez les actifs numériques de votre organisation.',
    total: 'Total',
    edit: "Modifier l'actif",
    editButton: 'Modifier',
    addNew: 'Ajouter un actif',
    name: "Nom de l'actif",
    type: "Type d'actif",
    ip: 'Adresse IP',
    os: "Système d'exploitation",
    criticality: 'Criticité',
    status: 'Statut',
    description: 'Description',
    save: 'Enregistrer les modifications',
    add: 'Ajouter un actif',
    cancel: 'Annuler',
    inventory: 'Inventaire des actifs',
    search: 'Rechercher par nom, type, IP ou système...',
    actions: 'Actions',
    delete: 'Supprimer',
    noAssets: 'Aucun actif trouvé.',
    invalidIP: 'Veuillez saisir une adresse IPv4 valide.',
    updated: 'Actif modifié avec succès !',
    added: 'Actif ajouté avec succès !',
    deleted: 'Actif supprimé avec succès !',
    confirmDelete: 'Voulez-vous vraiment supprimer cet actif ?',
    filterType: 'Filtrer par type',
    filterCriticality: 'Filtrer par criticité',
    filterStatus: 'Filtrer par statut',
    all: 'Tous',
    sortBy: 'Trier par',
    sortName: 'Nom',
    sortType: 'Type',
    sortIP: 'Adresse IP',
    sortCriticality: 'Criticité',
    sortStatus: 'Statut',
    ascending: 'Croissant',
    descending: 'Décroissant',
    rowsPerPage: 'Lignes par page',
    page: 'Page',
    of: 'sur',
    previous: 'Précédent',
    next: 'Suivant',
    details: 'Détails',
    back: "Retour à l'inventaire",
    exportPDF: 'Exporter en PDF',
    noDescription: 'Aucune description disponible.',
    nameRequired: "Le nom de l'actif est obligatoire.",
    osRequired: "Le système d'exploitation est obligatoire.",
    exportError: "Échec de l'exportation PDF.",
    exampleName: 'Exemple : Serveur principal',
    osPlaceholder: 'Linux / Windows',
    types: ['Serveur', 'Ordinateur', 'Base de données', 'Application', 'Équipement réseau'],
    statuses: ['Actif', 'Inactif', 'En maintenance'],
    levels: ['Faible', 'Moyenne', 'Élevée', 'Critique']
  },

  ar: {
    title: 'الأصول الرقمية',
    subtitle: 'إدارة ومراقبة الأصول الرقمية للمؤسسة.',
    total: 'الإجمالي',
    edit: 'تعديل الأصل',
    editButton: 'تعديل',
    addNew: 'إضافة أصل جديد',
    name: 'اسم الأصل',
    type: 'نوع الأصل',
    ip: 'عنوان IP',
    os: 'نظام التشغيل',
    criticality: 'مستوى الأهمية',
    status: 'الحالة',
    description: 'الوصف',
    save: 'حفظ التعديلات',
    add: 'إضافة الأصل',
    cancel: 'إلغاء',
    inventory: 'قائمة الأصول',
    search: 'البحث بالاسم أو النوع أو IP أو النظام...',
    actions: 'الإجراءات',
    delete: 'حذف',
    noAssets: 'لم يتم العثور على أصول.',
    invalidIP: 'يرجى إدخال عنوان IPv4 صحيح.',
    updated: 'تم تعديل الأصل بنجاح!',
    added: 'تمت إضافة الأصل بنجاح!',
    deleted: 'تم حذف الأصل بنجاح!',
    confirmDelete: 'هل أنت متأكد من حذف هذا الأصل؟',
    filterType: 'التصفية حسب النوع',
    filterCriticality: 'التصفية حسب الأهمية',
    filterStatus: 'التصفية حسب الحالة',
    all: 'الكل',
    sortBy: 'الترتيب حسب',
    sortName: 'الاسم',
    sortType: 'النوع',
    sortIP: 'عنوان IP',
    sortCriticality: 'الأهمية',
    sortStatus: 'الحالة',
    ascending: 'تصاعدي',
    descending: 'تنازلي',
    rowsPerPage: 'عدد العناصر في الصفحة',
    page: 'الصفحة',
    of: 'من',
    previous: 'السابق',
    next: 'التالي',
    details: 'التفاصيل',
    back: 'العودة إلى قائمة الأصول',
    exportPDF: 'تصدير PDF',
    noDescription: 'لا يوجد وصف متاح.',
    nameRequired: 'اسم الأصل مطلوب.',
    osRequired: 'نظام التشغيل مطلوب.',
    exportError: 'فشل تصدير ملف PDF.',
    exampleName: 'مثال: الخادم الرئيسي',
    osPlaceholder: 'Linux / Windows',
    types: ['خادم', 'حاسوب', 'قاعدة بيانات', 'تطبيق', 'جهاز شبكة'],
    statuses: ['نشط', 'غير نشط', 'قيد الصيانة'],
    levels: ['منخفض', 'متوسط', 'مرتفع', 'حرج']
  },

  es: {
    title: 'Activos digitales',
    subtitle: 'Gestiona y supervisa los activos digitales de tu organización.',
    total: 'Total',
    edit: 'Editar activo',
    editButton: 'Editar',
    addNew: 'Añadir nuevo activo',
    name: 'Nombre del activo',
    type: 'Tipo de activo',
    ip: 'Dirección IP',
    os: 'Sistema operativo',
    criticality: 'Criticidad',
    status: 'Estado',
    description: 'Descripción',
    save: 'Guardar cambios',
    add: 'Añadir activo',
    cancel: 'Cancelar',
    inventory: 'Inventario de activos',
    search: 'Buscar por nombre, tipo, IP o sistema...',
    actions: 'Acciones',
    delete: 'Eliminar',
    noAssets: 'No se encontraron activos.',
    invalidIP: 'Introduce una dirección IPv4 válida.',
    updated: '¡Activo actualizado correctamente!',
    added: '¡Activo añadido correctamente!',
    deleted: '¡Activo eliminado correctamente!',
    confirmDelete: '¿Estás seguro de que deseas eliminar este activo?',
    filterType: 'Filtrar por tipo',
    filterCriticality: 'Filtrar por criticidad',
    filterStatus: 'Filtrar por estado',
    all: 'Todos',
    sortBy: 'Ordenar por',
    sortName: 'Nombre',
    sortType: 'Tipo',
    sortIP: 'Dirección IP',
    sortCriticality: 'Criticidad',
    sortStatus: 'Estado',
    ascending: 'Ascendente',
    descending: 'Descendente',
    rowsPerPage: 'Filas por página',
    page: 'Página',
    of: 'de',
    previous: 'Anterior',
    next: 'Siguiente',
    details: 'Detalles',
    back: 'Volver al inventario',
    exportPDF: 'Exportar PDF',
    noDescription: 'No hay ninguna descripción disponible.',
    nameRequired: 'El nombre del activo es obligatorio.',
    osRequired: 'El sistema operativo es obligatorio.',
    exportError: 'Error al exportar el archivo PDF.',
    exampleName: 'Ejemplo: Servidor principal',
    osPlaceholder: 'Linux / Windows',
    types: ['Servidor', 'Ordenador', 'Base de datos', 'Aplicación', 'Dispositivo de red'],
    statuses: ['Activo', 'Inactivo', 'En mantenimiento'],
    levels: ['Baja', 'Media', 'Alta', 'Crítica']
  }
};

const ipPattern =
  /^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/;

function DigitalAssets({ language = 'en' }) {
  const t = labels[language] || labels.en;

  const [assets, setAssets] = useState(() => {
    try {
      const savedAssets = localStorage.getItem('cyvora_assets');

      if (!savedAssets) return initialAssets;

      const parsedAssets = JSON.parse(savedAssets);

      return Array.isArray(parsedAssets)
        ? parsedAssets
        : initialAssets;
    } catch {
      return initialAssets;
    }
  });

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [errors, setErrors] = useState({});

  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterCriticality, setFilterCriticality] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const [sortBy, setSortBy] = useState('assetName');
  const [sortDirection, setSortDirection] = useState('asc');

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    localStorage.setItem('cyvora_assets', JSON.stringify(assets));
  }, [assets]);

  function validateField(name, value) {
    if (name === 'assetName' && !value.trim()) {
      return t.nameRequired;
    }

    if (name === 'ipAddress' && !ipPattern.test(value.trim())) {
      return t.invalidIP;
    }

    if (name === 'operatingSystem' && !value.trim()) {
      return t.osRequired;
    }

    return '';
  }

  function validateForm() {
    const newErrors = {
      assetName: validateField('assetName', form.assetName),
      ipAddress: validateField('ipAddress', form.ipAddress),
      operatingSystem: validateField(
        'operatingSystem',
        form.operatingSystem
      )
    };

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: validateField(name, value)
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) return;

    if (editingId !== null) {
      const updatedAssets = assets.map((asset) =>
        asset.id === editingId
          ? { ...form, id: editingId }
          : asset
      );

      setAssets(updatedAssets);

      if (selectedAsset?.id === editingId) {
        setSelectedAsset({
          ...form,
          id: editingId
        });
      }

      alert(t.updated);
    } else {
      const newAsset = {
        ...form,
        id: Date.now()
      };

      setAssets((previous) => [...previous, newAsset]);
      alert(t.added);
    }

    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  function handleEdit(asset) {
    setForm({
      assetName: asset.assetName || '',
      assetType: asset.assetType || 'Server',
      ipAddress: asset.ipAddress || '',
      operatingSystem: asset.operatingSystem || '',
      criticality: asset.criticality || 'Medium',
      status: asset.status || 'Active',
      description: asset.description || ''
    });

    setEditingId(asset.id);
    setSelectedAsset(null);
    setErrors({});

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  function handleDelete(id) {
    const confirmed = window.confirm(t.confirmDelete);

    if (!confirmed) return;

    setAssets((previous) =>
      previous.filter((asset) => asset.id !== id)
    );

    if (selectedAsset?.id === id) {
      setSelectedAsset(null);
    }

    alert(t.deleted);
  }

  function handleCancel() {
    setForm(emptyForm);
    setEditingId(null);
    setErrors({});
  }

  function handleExportPDF(asset) {
    const columns = [
      { header: t.name, dataKey: 'assetName' },
      { header: t.type, dataKey: 'assetType' },
      { header: t.ip, dataKey: 'ipAddress' },
      { header: t.os, dataKey: 'operatingSystem' },
      { header: t.criticality, dataKey: 'criticality' },
      { header: t.status, dataKey: 'status' },
      { header: t.description, dataKey: 'description' }
    ];

    const translatedAsset = {
      ...asset,
      assetType: translateType(asset.assetType),
      criticality: translateCriticality(asset.criticality),
      status: translateStatus(asset.status)
    };

    try {
      exportToPDF(
        [translatedAsset],
        columns,
        `${t.details} - ${asset.assetName}`,
        `asset-${asset.id}`
      );
    } catch (error) {
      console.error('CYVORA asset PDF export error:', error);
      alert(t.exportError);
    }
  }

  function translateType(type) {
    const index = [
      'Server',
      'Computer',
      'Database',
      'Application',
      'Network Device'
    ].indexOf(type);

    return index >= 0 ? t.types[index] : type;
  }

  function translateStatus(status) {
    const index = [
      'Active',
      'Inactive',
      'Under Maintenance'
    ].indexOf(status);

    return index >= 0 ? t.statuses[index] : status;
  }

  function translateCriticality(level) {
    const index = [
      'Low',
      'Medium',
      'High',
      'Critical'
    ].indexOf(level);

    return index >= 0 ? t.levels[index] : level;
  }

  // Independent details view.
  if (selectedAsset) {
    return (
      <section
        className="assets-page"
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="assets-heading">
          <div>
            <h1>{t.details}</h1>
            <p>{selectedAsset.assetName}</p>
          </div>
        </div>

        <div className="asset-form">
          <h2>{selectedAsset.assetName}</h2>

          <div className="asset-form-grid">
            <div className="asset-field">
              <label>{t.name}</label>
              <p>{selectedAsset.assetName}</p>
            </div>

            <div className="asset-field">
              <label>{t.type}</label>
              <p>{translateType(selectedAsset.assetType)}</p>
            </div>

            <div className="asset-field">
              <label>{t.ip}</label>
              <p>{selectedAsset.ipAddress}</p>
            </div>

            <div className="asset-field">
              <label>{t.os}</label>
              <p>{selectedAsset.operatingSystem}</p>
            </div>

            <div className="asset-field">
              <label>{t.criticality}</label>
              <p>
                {translateCriticality(selectedAsset.criticality)}
              </p>
            </div>

            <div className="asset-field">
              <label>{t.status}</label>
              <p>{translateStatus(selectedAsset.status)}</p>
            </div>

            <div className="asset-field full-width">
              <label>{t.description}</label>
              <p>
                {selectedAsset.description || t.noDescription}
              </p>
            </div>
          </div>

          <div className="asset-form-actions">
            <button
              type="button"
              className="asset-submit"
              onClick={() => handleExportPDF(selectedAsset)}
            >
              {t.exportPDF}
            </button>

            <button
              type="button"
              className="asset-edit"
              onClick={() => handleEdit(selectedAsset)}
            >
              {t.edit}
            </button>

            <button
              type="button"
              className="asset-delete"
              onClick={() => handleDelete(selectedAsset.id)}
            >
              {t.delete}
            </button>

            <button
              type="button"
              className="asset-cancel"
              onClick={() => setSelectedAsset(null)}
            >
              {t.back}
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Search and filtering.
  const filteredAssets = assets.filter((asset) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      (asset.assetName || '').toLowerCase().includes(searchValue) ||
      (asset.assetType || '').toLowerCase().includes(searchValue) ||
      (asset.ipAddress || '').toLowerCase().includes(searchValue) ||
      (asset.operatingSystem || '').toLowerCase().includes(searchValue);

    const matchesType =
      filterType === 'All' || asset.assetType === filterType;

    const matchesCriticality =
      filterCriticality === 'All' ||
      asset.criticality === filterCriticality;

    const matchesStatus =
      filterStatus === 'All' || asset.status === filterStatus;

    return (
      matchesSearch &&
      matchesType &&
      matchesCriticality &&
      matchesStatus
    );
  });

  // Sorting.
  const sortedAssets = [...filteredAssets].sort((a, b) => {
    const valueA = String(a[sortBy] || '').toLowerCase();
    const valueB = String(b[sortBy] || '').toLowerCase();

    const comparison = valueA.localeCompare(valueB);

    return sortDirection === 'asc' ? comparison : -comparison;
  });

  // Pagination.
  const totalPages = Math.max(
    1,
    Math.ceil(sortedAssets.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;

  const paginatedAssets = sortedAssets.slice(
    startIndex,
    startIndex + pageSize
  );

  function resetPage() {
    setPage(1);
  }

  return (
    <section
      className="assets-page"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="assets-heading">
        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <span className="assets-count">
          {t.total}: {assets.length}
        </span>
      </div>

      <form className="asset-form" onSubmit={handleSubmit}>
        <h2>{editingId !== null ? t.edit : t.addNew}</h2>

        <div className="asset-form-grid">
          <div className="asset-field">
            <label>{t.name}</label>
            <input
              name="assetName"
              value={form.assetName}
              onChange={handleChange}
              placeholder={t.exampleName}
              required
            />
            {errors.assetName && (
              <small role="alert">{errors.assetName}</small>
            )}
          </div>

          <div className="asset-field">
            <label>{t.type}</label>
            <select
              name="assetType"
              value={form.assetType}
              onChange={handleChange}
            >
              {[
                'Server',
                'Computer',
                'Database',
                'Application',
                'Network Device'
              ].map((type, index) => (
                <option key={type} value={type}>
                  {t.types[index]}
                </option>
              ))}
            </select>
          </div>

          <div className="asset-field">
            <label>{t.ip}</label>
            <input
              name="ipAddress"
              value={form.ipAddress}
              onChange={handleChange}
              placeholder="192.168.1.10"
              required
            />
            {errors.ipAddress && (
              <small role="alert">{errors.ipAddress}</small>
            )}
          </div>

          <div className="asset-field">
            <label>{t.os}</label>
            <input
              name="operatingSystem"
              value={form.operatingSystem}
              onChange={handleChange}
              placeholder={t.osPlaceholder}
              required
            />
            {errors.operatingSystem && (
              <small role="alert">{errors.operatingSystem}</small>
            )}
          </div>

          <div className="asset-field">
            <label>{t.criticality}</label>
            <select
              name="criticality"
              value={form.criticality}
              onChange={handleChange}
            >
              {['Low', 'Medium', 'High', 'Critical'].map(
                (level, index) => (
                  <option key={level} value={level}>
                    {t.levels[index]}
                  </option>
                )
              )}
            </select>
          </div>

          <div className="asset-field">
            <label>{t.status}</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              {[
                'Active',
                'Inactive',
                'Under Maintenance'
              ].map((status, index) => (
                <option key={status} value={status}>
                  {t.statuses[index]}
                </option>
              ))}
            </select>
          </div>

          <div className="asset-field full-width">
            <label>{t.description}</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder={t.description}
              rows="3"
            />
          </div>
        </div>

        <div className="asset-form-actions">
          <button type="submit" className="asset-submit">
            {editingId !== null ? t.save : t.add}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="asset-cancel"
              onClick={handleCancel}
            >
              {t.cancel}
            </button>
          )}
        </div>
      </form>

      <div className="asset-list">
        <div className="asset-list-heading">
          <h2>{t.inventory}</h2>

          <input
            className="asset-search"
            placeholder={t.search}
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              resetPage();
            }}
          />
        </div>

        <div className="asset-toolbar">
          <select
            value={filterType}
            onChange={(event) => {
              setFilterType(event.target.value);
              resetPage();
            }}
          >
            <option value="All">
              {t.filterType}: {t.all}
            </option>
            {[
              'Server',
              'Computer',
              'Database',
              'Application',
              'Network Device'
            ].map((type, index) => (
              <option key={type} value={type}>
                {t.types[index]}
              </option>
            ))}
          </select>

          <select
            value={filterCriticality}
            onChange={(event) => {
              setFilterCriticality(event.target.value);
              resetPage();
            }}
          >
            <option value="All">
              {t.filterCriticality}: {t.all}
            </option>
            {['Low', 'Medium', 'High', 'Critical'].map(
              (level, index) => (
                <option key={level} value={level}>
                  {t.levels[index]}
                </option>
              )
            )}
          </select>

          <select
            value={filterStatus}
            onChange={(event) => {
              setFilterStatus(event.target.value);
              resetPage();
            }}
          >
            <option value="All">
              {t.filterStatus}: {t.all}
            </option>
            {[
              'Active',
              'Inactive',
              'Under Maintenance'
            ].map((status, index) => (
              <option key={status} value={status}>
                {t.statuses[index]}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="assetName">
              {t.sortBy}: {t.sortName}
            </option>
            <option value="assetType">{t.sortType}</option>
            <option value="ipAddress">{t.sortIP}</option>
            <option value="criticality">
              {t.sortCriticality}
            </option>
            <option value="status">{t.sortStatus}</option>
          </select>

          <select
            value={sortDirection}
            onChange={(event) =>
              setSortDirection(event.target.value)
            }
          >
            <option value="asc">{t.ascending}</option>
            <option value="desc">{t.descending}</option>
          </select>
        </div>

        <div className="asset-table-wrapper">
          <table className="asset-table">
            <thead>
              <tr>
                <th>{t.name}</th>
                <th>{t.type}</th>
                <th>{t.ip}</th>
                <th>{t.criticality}</th>
                <th>{t.status}</th>
                <th>{t.actions}</th>
              </tr>
            </thead>

            <tbody>
              {paginatedAssets.length > 0 ? (
                paginatedAssets.map((asset) => (
                  <tr key={asset.id}>
                    <td>{asset.assetName}</td>
                    <td>{translateType(asset.assetType)}</td>
                    <td>{asset.ipAddress}</td>
                    <td>
                      {translateCriticality(asset.criticality)}
                    </td>
                    <td>{translateStatus(asset.status)}</td>
                    <td>
                      <button
                        type="button"
                        className="asset-edit"
                        onClick={() => setSelectedAsset(asset)}
                      >
                        {t.details}
                      </button>

                      <button
                        type="button"
                        className="asset-edit"
                        onClick={() => handleEdit(asset)}
                      >
                        {t.editButton}
                      </button>

                      <button
                        type="button"
                        className="asset-delete"
                        onClick={() => handleDelete(asset.id)}
                      >
                        {t.delete}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6">{t.noAssets}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="asset-pagination">
          <div className="asset-page-size">
            <label>{t.rowsPerPage}</label>

            <select
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                resetPage();
              }}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          <div className="asset-page-controls">
            <span>
              {t.page} {currentPage} {t.of} {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
            >
              {t.previous}
            </button>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
            >
              {t.next}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DigitalAssets;