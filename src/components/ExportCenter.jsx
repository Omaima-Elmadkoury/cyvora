import { useState } from 'react';
import { exportToCSV, exportToPDF } from '../utils/exportData';
import './ExportCenter.css';

const datasets = {
  assets: {
    storageKey: 'cyvora_assets',
    fileName: 'digital-assets',
    columns: [
      { dataKey: 'assetName', label: 'assetName' },
      { dataKey: 'assetType', label: 'assetType' },
      { dataKey: 'ipAddress', label: 'ipAddress' },
      { dataKey: 'operatingSystem', label: 'operatingSystem' },
      { dataKey: 'criticality', label: 'criticality' },
      { dataKey: 'status', label: 'status' },
      { dataKey: 'description', label: 'description' }
    ]
  },

  vulnerabilities: {
    storageKey: 'cyvora_vulnerabilities',
    fileName: 'vulnerabilities',
    columns: [
      { dataKey: 'title', label: 'title' },
      { dataKey: 'assetId', label: 'assetId' },
      { dataKey: 'severity', label: 'severity' },
      { dataKey: 'discoveryDate', label: 'discoveryDate' },
      { dataKey: 'status', label: 'status' },
      { dataKey: 'description', label: 'description' }
    ]
  },

  incidents: {
    storageKey: 'cyvora_incidents',
    fileName: 'security-incidents',
    columns: [
      { dataKey: 'title', label: 'title' },
      { dataKey: 'assetId', label: 'assetId' },
      { dataKey: 'incidentType', label: 'incidentType' },
      { dataKey: 'severity', label: 'severity' },
      { dataKey: 'incidentDate', label: 'incidentDate' },
      { dataKey: 'status', label: 'status' },
      { dataKey: 'description', label: 'description' }
    ]
  },

  risks: {
    storageKey: 'cyvora_risks',
    fileName: 'risk-assessments',
    columns: [
      { dataKey: 'title', label: 'title' },
      { dataKey: 'vulnerabilityId', label: 'vulnerabilityId' },
      { dataKey: 'likelihood', label: 'likelihood' },
      { dataKey: 'impact', label: 'impact' },
      { dataKey: 'score', label: 'score' },
      { dataKey: 'assessmentDate', label: 'assessmentDate' },
      { dataKey: 'status', label: 'status' },
      { dataKey: 'description', label: 'description' }
    ]
  },

  actions: {
    storageKey: 'cyvora_actions',
    fileName: 'remediation-actions',
    columns: [
      { dataKey: 'title', label: 'title' },
      { dataKey: 'vulnerabilityId', label: 'vulnerabilityId' },
      { dataKey: 'assignedTo', label: 'assignedTo' },
      { dataKey: 'dueDate', label: 'dueDate' },
      { dataKey: 'status', label: 'status' },
      { dataKey: 'description', label: 'description' }
    ]
  }
};

const translations = {
  en: {
    title: 'Data Export Center',
    subtitle: 'Export your cybersecurity data and reports.',
    choose: 'Select data category',
    assets: 'Digital Assets',
    vulnerabilities: 'Vulnerabilities',
    incidents: 'Security Incidents',
    risks: 'Risk Assessments',
    actions: 'Remediation Actions',
    csv: 'Export CSV',
    pdf: 'Export PDF',
    note: 'Choose a category and select your preferred export format.',
    noData: 'No data available to export.',
    success: 'Export completed successfully.',
    error: 'An error occurred during export.',
    headers: {
      assetName: 'Asset Name',
      assetType: 'Asset Type',
      ipAddress: 'IP Address',
      operatingSystem: 'Operating System',
      criticality: 'Criticality',
      status: 'Status',
      description: 'Description',
      title: 'Title',
      assetId: 'Asset ID',
      severity: 'Severity',
      discoveryDate: 'Discovery Date',
      incidentType: 'Incident Type',
      incidentDate: 'Incident Date',
      vulnerabilityId: 'Vulnerability ID',
      likelihood: 'Likelihood',
      impact: 'Impact',
      score: 'Risk Score',
      assessmentDate: 'Assessment Date',
      assignedTo: 'Assigned To',
      dueDate: 'Due Date'
    }
  },

  fr: {
    title: 'Centre d’exportation des données',
    subtitle: 'Exportez vos données et rapports de cybersécurité.',
    choose: 'Sélectionner une catégorie',
    assets: 'Actifs numériques',
    vulnerabilities: 'Vulnérabilités',
    incidents: 'Incidents de sécurité',
    risks: 'Évaluations des risques',
    actions: 'Actions correctives',
    csv: 'Exporter CSV',
    pdf: 'Exporter PDF',
    note: 'Choisissez une catégorie et le format d’exportation.',
    noData: 'Aucune donnée disponible.',
    success: 'Exportation terminée avec succès.',
    error: 'Une erreur est survenue lors de l’exportation.',
    headers: {
      assetName: 'Nom de l’actif',
      assetType: 'Type d’actif',
      ipAddress: 'Adresse IP',
      operatingSystem: 'Système d’exploitation',
      criticality: 'Criticité',
      status: 'Statut',
      description: 'Description',
      title: 'Titre',
      assetId: 'ID de l’actif',
      severity: 'Gravité',
      discoveryDate: 'Date de découverte',
      incidentType: 'Type d’incident',
      incidentDate: 'Date de l’incident',
      vulnerabilityId: 'ID de vulnérabilité',
      likelihood: 'Probabilité',
      impact: 'Impact',
      score: 'Score de risque',
      assessmentDate: 'Date d’évaluation',
      assignedTo: 'Assigné à',
      dueDate: 'Date limite'
    }
  },

  ar: {
    title: 'مركز تصدير البيانات',
    subtitle: 'قم بتصدير بيانات وتقارير الأمن السيبراني.',
    choose: 'اختر فئة البيانات',
    assets: 'الأصول الرقمية',
    vulnerabilities: 'الثغرات الأمنية',
    incidents: 'الحوادث الأمنية',
    risks: 'تقييمات المخاطر',
    actions: 'إجراءات المعالجة',
    csv: 'تصدير CSV',
    pdf: 'تصدير PDF',
    note: 'اختر فئة البيانات ثم صيغة التصدير المناسبة.',
    noData: 'لا توجد بيانات متاحة للتصدير.',
    success: 'تم التصدير بنجاح.',
    error: 'حدث خطأ أثناء التصدير.',
    headers: {
      assetName: 'اسم الأصل',
      assetType: 'نوع الأصل',
      ipAddress: 'عنوان IP',
      operatingSystem: 'نظام التشغيل',
      criticality: 'الأهمية',
      status: 'الحالة',
      description: 'الوصف',
      title: 'العنوان',
      assetId: 'معرف الأصل',
      severity: 'الخطورة',
      discoveryDate: 'تاريخ الاكتشاف',
      incidentType: 'نوع الحادث',
      incidentDate: 'تاريخ الحادث',
      vulnerabilityId: 'معرف الثغرة',
      likelihood: 'احتمالية الحدوث',
      impact: 'التأثير',
      score: 'درجة المخاطر',
      assessmentDate: 'تاريخ التقييم',
      assignedTo: 'المسؤول',
      dueDate: 'تاريخ الاستحقاق'
    }
  },

  es: {
    title: 'Centro de exportación de datos',
    subtitle: 'Exporta tus datos e informes de ciberseguridad.',
    choose: 'Seleccionar categoría de datos',
    assets: 'Activos digitales',
    vulnerabilities: 'Vulnerabilidades',
    incidents: 'Incidentes de seguridad',
    risks: 'Evaluaciones de riesgos',
    actions: 'Acciones de remediación',
    csv: 'Exportar CSV',
    pdf: 'Exportar PDF',
    note: 'Selecciona una categoría y el formato de exportación que prefieras.',
    noData: 'No hay datos disponibles para exportar.',
    success: 'La exportación se ha completado correctamente.',
    error: 'Se ha producido un error durante la exportación.',
    headers: {
      assetName: 'Nombre del activo',
      assetType: 'Tipo de activo',
      ipAddress: 'Dirección IP',
      operatingSystem: 'Sistema operativo',
      criticality: 'Criticidad',
      status: 'Estado',
      description: 'Descripción',
      title: 'Título',
      assetId: 'ID del activo',
      severity: 'Gravedad',
      discoveryDate: 'Fecha de descubrimiento',
      incidentType: 'Tipo de incidente',
      incidentDate: 'Fecha del incidente',
      vulnerabilityId: 'ID de vulnerabilidad',
      likelihood: 'Probabilidad',
      impact: 'Impacto',
      score: 'Puntuación de riesgo',
      assessmentDate: 'Fecha de evaluación',
      assignedTo: 'Responsable',
      dueDate: 'Fecha límite'
    }
  }
};

function ExportCenter({ language = 'fr' }) {
  const [selectedCategory, setSelectedCategory] = useState('assets');

  const t = translations[language] || translations.fr;
  const selectedDataset = datasets[selectedCategory];

  const getData = () => {
    try {
      const storedData = localStorage.getItem(
        selectedDataset.storageKey
      );

      const parsedData = storedData
        ? JSON.parse(storedData)
        : [];

      if (!Array.isArray(parsedData)) return [];

      // Calculate risk score if it is missing.
      if (selectedCategory === 'risks') {
        return parsedData.map((item) => ({
          ...item,
          score:
            item.score !== undefined && item.score !== null
              ? item.score
              : Number(item.likelihood || 0) *
                Number(item.impact || 0)
        }));
      }

      return parsedData;
    } catch {
      return [];
    }
  };

  const handleExport = (format) => {
    const data = getData();

    if (data.length === 0) {
      alert(t.noData);
      return;
    }

    const columns = selectedDataset.columns.map((column) => ({
      header: t.headers[column.label],
      dataKey: column.dataKey
    }));

    try {
      if (format === 'csv') {
        exportToCSV(
          data,
          columns,
          selectedDataset.fileName
        );
      } else {
        exportToPDF(
          data,
          columns,
          t[selectedCategory],
          selectedDataset.fileName
        );
      }

      alert(t.success);
    } catch (error) {
      console.error('CYVORA export error:', error);
      alert(t.error);
    }
  };

  return (
    <div
      className="export-center"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="export-header">
        <div>
          <span className="export-tag">CYVORA / REPORTING</span>
          <h2>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>
      </div>

      <div className="export-card">
        <div className="export-icon">⇩</div>

        <label htmlFor="export-category">
          {t.choose}
        </label>

        <select
          id="export-category"
          value={selectedCategory}
          onChange={(event) =>
            setSelectedCategory(event.target.value)
          }
        >
          <option value="assets">{t.assets}</option>
          <option value="vulnerabilities">
            {t.vulnerabilities}
          </option>
          <option value="incidents">{t.incidents}</option>
          <option value="risks">{t.risks}</option>
          <option value="actions">{t.actions}</option>
        </select>

        <p className="export-note">{t.note}</p>

        <div className="export-buttons">
          <button
            type="button"
            className="export-btn csv-btn"
            onClick={() => handleExport('csv')}
          >
            <span>↓</span> {t.csv}
          </button>

          <button
            type="button"
            className="export-btn pdf-btn"
            onClick={() => handleExport('pdf')}
          >
            <span>↓</span> {t.pdf}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExportCenter;