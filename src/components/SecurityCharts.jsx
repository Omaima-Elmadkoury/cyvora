import { useEffect, useState } from 'react';

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Filler
} from 'chart.js';

import { Pie, Doughnut, Bar, Line, Radar } from 'react-chartjs-2';
import './SecurityCharts.css';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Filler
);

// Read and validate localStorage data.
function readData(key) {
  try {
    const saved = localStorage.getItem(key);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const labels = {
  en: {
    heading: 'Security Analytics',
    subtitle: "Visual overview of your organization's security data.",
    incidentsByType: 'Incidents by Type',
    vulnerabilitiesBySeverity: 'Vulnerabilities by Severity',
    risksByAsset: 'Risk Assessments by Asset',
    incidentsOverTime: 'Incidents Over Time',
    performance: 'Cybersecurity Performance',
    incidentLabel: 'Security Incidents',
    riskLabel: 'Risk Assessments',
    performanceLabel: 'Performance (%)',
    assetInventory: 'Asset Inventory Completeness',
    vulnerabilityManagement: 'Vulnerability Management',
    incidentResponse: 'Incident Response',
    riskTreatment: 'Risk Treatment',
    remediation: 'Remediation',
    noIncidents: 'No incident data available.',
    noVulnerabilities: 'No vulnerability data available.',
    noAssets: 'No asset data available.',
    noIncidentDates: 'No incident date data available.',
    periodFilter: 'Filter by period',
    allPeriods: 'All periods',
    day: 'Today',
    week: 'Last 7 days',
    month: 'This month',
    year: 'This year',
    typeFilter: 'Filter by incident type',
    allTypes: 'All types',
    severity: {
      Critical: 'Critical',
      High: 'High',
      Medium: 'Medium',
      Low: 'Low'
    }
  },

  fr: {
    heading: 'Analyse de sécurité',
    subtitle: 'Vue graphique des données de sécurité de votre organisation.',
    incidentsByType: 'Incidents par type',
    vulnerabilitiesBySeverity: 'Vulnérabilités par gravité',
    risksByAsset: 'Évaluations des risques par actif',
    incidentsOverTime: 'Incidents au fil du temps',
    performance: 'Performance en cybersécurité',
    incidentLabel: 'Incidents de sécurité',
    riskLabel: 'Évaluations des risques',
    performanceLabel: 'Performance (%)',
    assetInventory: 'Complétude de l’inventaire',
    vulnerabilityManagement: 'Gestion des vulnérabilités',
    incidentResponse: 'Réponse aux incidents',
    riskTreatment: 'Traitement des risques',
    remediation: 'Mesures correctives',
    noIncidents: 'Aucune donnée sur les incidents.',
    noVulnerabilities: 'Aucune donnée sur les vulnérabilités.',
    noAssets: 'Aucune donnée sur les actifs.',
    noIncidentDates: 'Aucune date d’incident disponible.',
    periodFilter: 'Filtrer par période',
    allPeriods: 'Toutes les périodes',
    day: 'Aujourd’hui',
    week: 'Les 7 derniers jours',
    month: 'Ce mois-ci',
    year: 'Cette année',
    typeFilter: 'Filtrer par type d’incident',
    allTypes: 'Tous les types',
    severity: {
      Critical: 'Critique',
      High: 'Élevée',
      Medium: 'Moyenne',
      Low: 'Faible'
    }
  },

  ar: {
    heading: 'تحليلات الأمن السيبراني',
    subtitle: 'عرض مرئي لبيانات الأمن الخاصة بالمؤسسة.',
    incidentsByType: 'الحوادث حسب النوع',
    vulnerabilitiesBySeverity: 'الثغرات حسب مستوى الخطورة',
    risksByAsset: 'تقييم المخاطر حسب الأصول',
    incidentsOverTime: 'الحوادث عبر الزمن',
    performance: 'أداء الأمن السيبراني',
    incidentLabel: 'الحوادث الأمنية',
    riskLabel: 'تقييمات المخاطر',
    performanceLabel: 'الأداء (%)',
    assetInventory: 'اكتمال جرد الأصول',
    vulnerabilityManagement: 'إدارة الثغرات الأمنية',
    incidentResponse: 'الاستجابة للحوادث',
    riskTreatment: 'معالجة المخاطر',
    remediation: 'الإجراءات التصحيحية',
    noIncidents: 'لا توجد بيانات عن الحوادث.',
    noVulnerabilities: 'لا توجد بيانات عن الثغرات الأمنية.',
    noAssets: 'لا توجد بيانات عن الأصول.',
    noIncidentDates: 'لا تتوفر تواريخ للحوادث.',
    periodFilter: 'تصفية حسب الفترة',
    allPeriods: 'جميع الفترات',
    day: 'اليوم',
    week: 'آخر 7 أيام',
    month: 'هذا الشهر',
    year: 'هذه السنة',
    typeFilter: 'تصفية حسب نوع الحادث',
    allTypes: 'جميع الأنواع',
    severity: {
      Critical: 'حرجة',
      High: 'مرتفعة',
      Medium: 'متوسطة',
      Low: 'منخفضة'
    }
  },

  es: {
    heading: 'Análisis de seguridad',
    subtitle: 'Vista gráfica de los datos de seguridad de tu organización.',
    incidentsByType: 'Incidentes por tipo',
    vulnerabilitiesBySeverity: 'Vulnerabilidades por gravedad',
    risksByAsset: 'Evaluaciones de riesgos por activo',
    incidentsOverTime: 'Incidentes a lo largo del tiempo',
    performance: 'Rendimiento en ciberseguridad',
    incidentLabel: 'Incidentes de seguridad',
    riskLabel: 'Evaluaciones de riesgos',
    performanceLabel: 'Rendimiento (%)',
    assetInventory: 'Integridad del inventario de activos',
    vulnerabilityManagement: 'Gestión de vulnerabilidades',
    incidentResponse: 'Respuesta a incidentes',
    riskTreatment: 'Tratamiento de riesgos',
    remediation: 'Remediación',
    noIncidents: 'No hay datos de incidentes disponibles.',
    noVulnerabilities: 'No hay datos de vulnerabilidades disponibles.',
    noAssets: 'No hay datos de activos disponibles.',
    noIncidentDates: 'No hay fechas de incidentes disponibles.',
    periodFilter: 'Filtrar por período',
    allPeriods: 'Todos los períodos',
    day: 'Hoy',
    week: 'Últimos 7 días',
    month: 'Este mes',
    year: 'Este año',
    typeFilter: 'Filtrar por tipo de incidente',
    allTypes: 'Todos los tipos',
    severity: {
      Critical: 'Crítica',
      High: 'Alta',
      Medium: 'Media',
      Low: 'Baja'
    }
  }
};

function SecurityCharts({ language = 'en' }) {
  const t = labels[language] || labels.en;

  const [data, setData] = useState({
    assets: [],
    vulnerabilities: [],
    incidents: [],
    risks: [],
    actions: []
  });

  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  // Load data and refresh it when the window regains focus.
  useEffect(() => {
    function loadData() {
      setData({
        assets: readData('cyvora_assets'),
        vulnerabilities: readData('cyvora_vulnerabilities'),
        incidents: readData('cyvora_incidents'),
        risks: readData('cyvora_risks'),
        actions: readData('cyvora_actions')
      });
    }

    loadData();

    window.addEventListener('focus', loadData);

    return () => {
      window.removeEventListener('focus', loadData);
    };
  }, []);

  // Return true when a record date matches the selected period.
  function isWithinPeriod(dateValue) {
    if (selectedPeriod === 'all') return true;
    if (!dateValue) return false;

    const date = new Date(`${dateValue}T00:00:00`);
    const today = new Date();

    if (Number.isNaN(date.getTime())) return false;

    const startOfToday = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    if (selectedPeriod === 'day') {
      return date >= startOfToday && date <= today;
    }

    if (selectedPeriod === 'week') {
      const sevenDaysAgo = new Date(startOfToday);
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);

      return date >= sevenDaysAgo && date <= today;
    }

    if (selectedPeriod === 'month') {
      return (
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      );
    }

    if (selectedPeriod === 'year') {
      return date.getFullYear() === today.getFullYear();
    }

    return true;
  }

  // Available incident types for the type filter.
  const incidentTypeOptions = [
    ...new Set(
      data.incidents.map(
        (incident) => incident.incidentType || 'Other'
      )
    )
  ];

  // Apply dashboard filters.
  const filteredData = {
    assets: data.assets,

    vulnerabilities: data.vulnerabilities.filter((item) =>
      isWithinPeriod(item.discoveryDate)
    ),

    incidents: data.incidents.filter((item) => {
      const matchesPeriod = isWithinPeriod(item.incidentDate);

      const matchesType =
        selectedType === 'all' ||
        (item.incidentType || 'Other') === selectedType;

      return matchesPeriod && matchesType;
    }),

    risks: data.risks.filter((item) =>
      isWithinPeriod(item.assessmentDate)
    ),

    actions: data.actions.filter((item) =>
      isWithinPeriod(item.dueDate)
    )
  };

  // Cybersecurity severity colors.
  const colors = {
    Critical: '#ef4444',
    High: '#f97316',
    Medium: '#eab308',
    Low: '#22c55e',
    Other: '#64748b'
  };

  // 1. PIE: Security incidents by type.
  const incidentTypeCounts = {};

  filteredData.incidents.forEach((incident) => {
    const type = incident.incidentType || 'Other';

    incidentTypeCounts[type] =
      (incidentTypeCounts[type] || 0) + 1;
  });

  const pieData = {
    labels: Object.keys(incidentTypeCounts),

    datasets: [{
      label: t.incidentLabel,
      data: Object.values(incidentTypeCounts),

      backgroundColor: [
        '#3478f6',
        '#22c7d6',
        '#6366f1',
        '#0ea5e9',
        '#8b5cf6',
        '#64748b'
      ],

      borderColor: '#151f30',
      borderWidth: 3,
      hoverOffset: 8
    }]
  };

  // 2. DOUGHNUT: Vulnerabilities by severity.
  const severityLevels = [
    'Critical',
    'High',
    'Medium',
    'Low'
  ];

  const doughnutData = {
    labels: severityLevels.map(
      (level) => t.severity[level]
    ),

    datasets: [{
      label: t.vulnerabilitiesBySeverity,

      data: severityLevels.map((level) =>
        filteredData.vulnerabilities.filter(
          (item) =>
            (item.severity || '').toLowerCase() ===
            level.toLowerCase()
        ).length
      ),

      backgroundColor: severityLevels.map(
        (level) => colors[level]
      ),

      borderColor: '#151f30',
      borderWidth: 3,
      hoverOffset: 8
    }]
  };

  // 3. BAR: Risk assessments by digital asset.
  const riskCounts = filteredData.assets.map((asset) => {
    const assetVulnerabilities =
      filteredData.vulnerabilities.filter(
        (vulnerability) =>
          String(vulnerability.assetId) === String(asset.id)
      );

    return filteredData.risks.filter((risk) =>
      assetVulnerabilities.some(
        (vulnerability) =>
          String(vulnerability.id) ===
          String(risk.vulnerabilityId)
      )
    ).length;
  });

  const barData = {
    labels: filteredData.assets.map(
      (asset) => asset.assetName || 'Unnamed Asset'
    ),

    datasets: [{
      label: t.riskLabel,
      data: riskCounts,
      backgroundColor: '#3478f6',
      hoverBackgroundColor: '#22c7d6',
      borderRadius: 7,
      borderSkipped: false,
      maxBarThickness: 48
    }]
  };

  // 4. LINE: Security incidents over time.
  const monthlyIncidents = {};

  const locale =
    language === 'fr'
      ? 'fr-FR'
      : language === 'ar'
        ? 'ar-MA'
        : language === 'es'
          ? 'es-ES'
          : 'en-US';

  filteredData.incidents.forEach((incident) => {
    if (!incident.incidentDate) return;

    const date = new Date(
      `${incident.incidentDate}T00:00:00`
    );

    if (Number.isNaN(date.getTime())) return;

    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, '0')}`;

    if (!monthlyIncidents[monthKey]) {
      monthlyIncidents[monthKey] = 0;
    }

    monthlyIncidents[monthKey]++;
  });

  const sortedMonths = Object.keys(monthlyIncidents).sort();

  // Include months with zero incidents between the first and last dates.
  const completeMonths = [];

  if (sortedMonths.length > 0) {
    const [firstYear, firstMonth] = sortedMonths[0]
      .split('-')
      .map(Number);

    const [lastYear, lastMonth] = sortedMonths[
      sortedMonths.length - 1
    ].split('-').map(Number);

    let current = new Date(
      firstYear,
      firstMonth - 1,
      1
    );

    const last = new Date(
      lastYear,
      lastMonth - 1,
      1
    );

    while (current <= last) {
      const year = current.getFullYear();

      const month = String(
        current.getMonth() + 1
      ).padStart(2, '0');

      const key = `${year}-${month}`;

      completeMonths.push({
        key,

        label: current.toLocaleString(locale, {
          month: 'short',
          year: 'numeric'
        }),

        count: monthlyIncidents[key] || 0
      });

      current.setMonth(current.getMonth() + 1);
    }
  }

  const lineData = {
    labels: completeMonths.map(
      (item) => item.label
    ),

    datasets: [{
      label: t.incidentLabel,
      data: completeMonths.map(
        (item) => item.count
      ),

      borderColor: '#3478f6',
      backgroundColor: 'rgba(52, 120, 246, 0.16)',
      pointBackgroundColor: '#22c7d6',
      pointBorderColor: '#151f30',
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 7,
      borderWidth: 3,
      fill: true,
      tension: 0.35
    }]
  };

  // 5. RADAR: Cybersecurity management performance.
  function percentage(completed, total) {
    if (total === 0) return 0;

    return Math.round(
      (completed / total) * 100
    );
  }

  // Asset inventory completeness.
  const completeAssets = filteredData.assets.filter((asset) => {
    const requiredFields = [
      asset.assetName,
      asset.assetType,
      asset.ipAddress,
      asset.operatingSystem,
      asset.criticality,
      asset.status
    ];

    return requiredFields.every(
      (value) => String(value || '').trim() !== ''
    );
  }).length;

  const assetInventoryScore = percentage(
    completeAssets,
    filteredData.assets.length
  );

  const resolvedVulnerabilities =
    filteredData.vulnerabilities.filter((item) =>
      ['resolved', 'closed', 'mitigated', 'fixed'].includes(
        (item.status || '').toLowerCase()
      )
    ).length;

  const resolvedIncidents =
    filteredData.incidents.filter((item) =>
      ['resolved', 'closed'].includes(
        (item.status || '').toLowerCase()
      )
    ).length;

  const mitigatedRisks =
    filteredData.risks.filter((item) =>
      (item.status || '').toLowerCase() === 'mitigated'
    ).length;

  const completedActions =
    filteredData.actions.filter((item) =>
      (item.status || '').toLowerCase() === 'completed'
    ).length;

  const radarData = {
    labels: [
      t.assetInventory,
      t.vulnerabilityManagement,
      t.incidentResponse,
      t.riskTreatment,
      t.remediation
    ],

    datasets: [{
      label: t.performanceLabel,

      data: [
        assetInventoryScore,

        percentage(
          resolvedVulnerabilities,
          filteredData.vulnerabilities.length
        ),

        percentage(
          resolvedIncidents,
          filteredData.incidents.length
        ),

        percentage(
          mitigatedRisks,
          filteredData.risks.length
        ),

        percentage(
          completedActions,
          filteredData.actions.length
        )
      ],

      backgroundColor: 'rgba(52, 120, 246, 0.20)',
      borderColor: '#3478f6',
      pointBackgroundColor: '#22c7d6',
      pointBorderColor: '#ffffff',
      pointHoverBackgroundColor: '#ffffff',
      pointHoverBorderColor: '#22c7d6',
      borderWidth: 2
    }]
  };

  // Shared chart styling.
  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        labels: {
          color: '#cbd5e1',
          padding: 18,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      }
    }
  };

  const axisOptions = {
    ...commonOptions,

    scales: {
      x: {
        ticks: {
          color: '#94a3b8'
        },

        grid: {
          color: 'rgba(148, 163, 184, 0.10)'
        },

        border: {
          color: 'rgba(148, 163, 184, 0.15)'
        }
      },

      y: {
        beginAtZero: true,

        ticks: {
          color: '#94a3b8',
          precision: 0
        },

        grid: {
          color: 'rgba(148, 163, 184, 0.10)'
        },

        border: {
          color: 'rgba(148, 163, 184, 0.15)'
        }
      }
    }
  };

  const radarOptions = {
    ...commonOptions,

    scales: {
      r: {
        min: 0,
        max: 100,

        ticks: {
          color: '#94a3b8',
          backdropColor: 'transparent',
          stepSize: 20
        },

        grid: {
          color: 'rgba(148, 163, 184, 0.18)'
        },

        angleLines: {
          color: 'rgba(148, 163, 184, 0.18)'
        },

        pointLabels: {
          color: '#cbd5e1',
          font: {
            size: 11
          }
        }
      }
    }
  };

  return (
    <section
      className="security-charts"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="charts-heading">
        <h2>{t.heading}</h2>
        <p>{t.subtitle}</p>
      </div>

      {/* Dashboard filters */}
      <div
        className="charts-filters"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '24px'
        }}
      >
        <select
          value={selectedPeriod}
          onChange={(event) =>
            setSelectedPeriod(event.target.value)
          }
          aria-label={t.periodFilter}
        >
          <option value="all">{t.allPeriods}</option>
          <option value="day">{t.day}</option>
          <option value="week">{t.week}</option>
          <option value="month">{t.month}</option>
          <option value="year">{t.year}</option>
        </select>

        <select
          value={selectedType}
          onChange={(event) =>
            setSelectedType(event.target.value)
          }
          aria-label={t.typeFilter}
        >
          <option value="all">{t.allTypes}</option>

          {incidentTypeOptions.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="charts-grid">

        {/* Pie Chart */}
        <div className="chart-card">
          <h3>{t.incidentsByType}</h3>

          <div className="chart-container">
            {filteredData.incidents.length > 0 ? (
              <Pie
                data={pieData}
                options={commonOptions}
              />
            ) : (
              <p className="no-chart-data">
                {t.noIncidents}
              </p>
            )}
          </div>
        </div>

        {/* Doughnut Chart */}
        <div className="chart-card">
          <h3>{t.vulnerabilitiesBySeverity}</h3>

          <div className="chart-container">
            {filteredData.vulnerabilities.length > 0 ? (
              <Doughnut
                data={doughnutData}
                options={commonOptions}
              />
            ) : (
              <p className="no-chart-data">
                {t.noVulnerabilities}
              </p>
            )}
          </div>
        </div>

        {/* Bar Chart */}
        <div className="chart-card">
          <h3>{t.risksByAsset}</h3>

          <div className="chart-container">
            {filteredData.assets.length > 0 ? (
              <Bar
                data={barData}
                options={axisOptions}
              />
            ) : (
              <p className="no-chart-data">
                {t.noAssets}
              </p>
            )}
          </div>
        </div>

        {/* Line Chart */}
        <div className="chart-card">
          <h3>{t.incidentsOverTime}</h3>

          <div className="chart-container">
            {completeMonths.length > 0 ? (
              <Line
                data={lineData}
                options={axisOptions}
              />
            ) : (
              <p className="no-chart-data">
                {t.noIncidentDates}
              </p>
            )}
          </div>
        </div>

        {/* Radar Chart */}
        <div className="chart-card radar-card">
          <h3>{t.performance}</h3>

          <div className="chart-container">
            <Radar
              data={radarData}
              options={radarOptions}
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default SecurityCharts;