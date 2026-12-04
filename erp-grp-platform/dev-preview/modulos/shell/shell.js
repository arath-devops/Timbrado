(() => {
  const LOGIN_HREF = '/login.html';
  const TASKS_KEY = 'erp_bandeja_tasks';

  const DEMO_MENUS = {
    'admin.acme': [
      {
        id: 'Inicio', label: 'Inicio', children: [
          { id: 'dashboard', label: 'Inicio', route: '/dashboard', module: 'core.shell' },
          { id: 'bandeja', label: 'Bandeja de aprobación', route: '/bandeja', module: 'core.workflow' }
        ]
      },
      {
        id: 'Administración', label: 'Administración', children: [
          { id: 'catalogos', label: 'Catálogos', route: '/catalogos', module: 'core.catalog' },
          { id: 'usuarios', label: 'Usuarios y permisos', route: '/usuarios', module: 'core.iam' }
        ]
      },
      {
        id: 'Operación', label: 'Operación', children: [
          { id: 'compras', label: 'Compras', route: '/compras', module: 'erp.procurement' },
          { id: 'inventarios', label: 'Inventarios', route: '/inventarios', module: 'erp.inventory' },
          { id: 'ventas', label: 'Ventas', route: '/ventas', module: 'erp.ar' }
        ]
      },
      {
        id: 'Finanzas', label: 'Finanzas', children: [
          { id: 'cxp', label: 'Cuentas por pagar', route: '/cxp', module: 'erp.ap' },
          { id: 'facturacion', label: 'Facturación', route: '/facturacion', module: 'erp.billing' },
          { id: 'cxc', label: 'Cuentas por cobrar', route: '/cxc', module: 'erp.ar' },
          { id: 'contabilidad', label: 'Contabilidad', route: '/contabilidad', module: 'erp.accounting' },
          { id: 'tesoreria', label: 'Tesorería', route: '/tesoreria', module: 'erp.treasury' }
        ]
      },
      {
        id: 'Plataforma', label: 'Plataforma', children: [
          { id: 'documentos', label: 'Documentos', route: '/documentos', module: 'core.document' },
          { id: 'auditoria', label: 'Auditoría', route: '/auditoria', module: 'core.audit' },
          { id: 'reportes', label: 'Reportes', route: '/reportes', module: 'core.report' }
        ]
      }
    ],
    'compras.acme': [
      {
        id: 'Inicio', label: 'Inicio', children: [
          { id: 'dashboard', label: 'Inicio', route: '/dashboard', module: 'core.shell' },
          { id: 'bandeja', label: 'Bandeja de aprobación', route: '/bandeja', module: 'core.workflow' }
        ]
      },
      {
        id: 'Administración', label: 'Administración', children: [
          { id: 'catalogos', label: 'Catálogos', route: '/catalogos', module: 'core.catalog' }
        ]
      },
      {
        id: 'Operación', label: 'Operación', children: [
          { id: 'compras', label: 'Compras', route: '/compras', module: 'erp.procurement' },
          { id: 'inventarios', label: 'Inventarios', route: '/inventarios', module: 'erp.inventory' }
        ]
      }
    ]
  };

  const DEMO_HOME = {
    'admin.acme': {
      roleLabel: 'Administrador',
      kpis: [
        { label: 'OC por aprobar', value: '7', hint: 'Compras', tone: 'warn', route: '/compras' },
        { label: 'Por recibir', value: '4', hint: 'Inventario', tone: '', route: '/inventarios' },
        { label: 'CxP esta semana', value: '$182k', hint: 'Cuentas por pagar', tone: 'danger', route: '/cxp' },
        { label: 'CxC vencido', value: '$96k', hint: 'Cuentas por cobrar', tone: 'warn', route: '/cxc' },
        { label: 'Efectivo', value: '$1.2M', hint: 'Tesorería', tone: 'ok', route: '/tesoreria' },
        { label: 'Alertas abiertas', value: '3', hint: 'Prioridad alta', tone: 'danger', route: '/bandeja' }
      ],
      inbox: [
        { title: 'OC-1042 · ACME Aceros', detail: 'Monto $248,000 · requiere 2º aprobador', tag: 'Alta', tone: 'high', route: '/bandeja', taskId: 't-oc-1042' },
        { title: 'Factura proveedor FP-889', detail: 'Excepción de match precio', tag: 'Media', tone: 'med', route: '/bandeja', taskId: 't-match-889' },
        { title: 'Pedido SO-331', detail: 'Cliente cerca del límite de crédito', tag: 'Alta', tone: 'high', route: '/bandeja', taskId: 't-credit-331' },
        { title: 'Pago tesorería PT-77', detail: 'Sobre umbral · doble control', tag: 'Media', tone: 'med', route: '/bandeja', taskId: 't-pay-77' }
      ],
      alerts: [
        { title: 'Crédito bloqueado', detail: 'Cliente Norte SA — no confirmar pedidos', tone: 'high' },
        { title: '3 OC sin recepción', detail: 'Antigüedad > 5 días', tone: 'med' },
        { title: '2 CFDI sin UUID en CxP', detail: 'Política fiscal MX activa', tone: 'info' }
      ]
    },
    'compras.acme': {
      roleLabel: 'Compras',
      kpis: [
        { label: 'Mis requisiciones', value: '5', hint: 'Borrador / enviadas', tone: '', route: '/compras' },
        { label: 'OC abiertas', value: '9', hint: 'Cantidad pendiente', tone: 'warn', route: '/compras' },
        { label: 'Por recibir', value: '3', hint: 'Entradas esperadas', tone: '', route: '/inventarios' },
        { label: 'Pendientes míos', value: '2', hint: 'Aprobaciones', tone: 'danger', route: '/bandeja' }
      ],
      inbox: [
        { title: 'RQ-220 · Empaques', detail: 'Espera aprobación de compras', tag: 'Media', tone: 'med', route: '/bandeja', taskId: 't-pr-220' },
        { title: 'OC-1038 · Tornillería', detail: 'Revisión de compras', tag: 'Baja', tone: 'low', route: '/bandeja', taskId: 't-oc-1038' }
      ],
      alerts: [
        { title: 'Artículo SKU-441 bajo ATP', detail: 'Disponible 12 · reservado 10', tone: 'med' },
        { title: 'Proveedor con RFC por completar', detail: 'Bloquea factura si aplica política', tone: 'info' }
      ]
    }
  };

  const DEMO_TASKS = {
    'admin.acme': [
      {
        id: 't-oc-1042', type: 'OC', folio: 'OC-1042', title: 'OC-1042 · ACME Aceros',
        summary: 'Orden de compra de acero estructural. Supera umbral de gerencia.',
        requester: 'Carlos López', org: 'ACME · Compras', amount: '$248,000 MXN',
        step: 'Gerente / 2º aprobador', age: '1 día', process: 'erp.po.approve',
        priority: 'Alta', tone: 'high', status: 'OPEN'
      },
      {
        id: 't-match-889', type: 'MATCH', folio: 'FP-889', title: 'Match CxP · FP-889',
        summary: 'Diferencia de precio fuera de tolerancia en triple match OC/GR/factura.',
        requester: 'Ana Pérez', org: 'ACME · CxP', amount: '$41,250 MXN',
        step: 'Controller finanzas', age: '5 h', process: 'erp.ap.match_exception',
        priority: 'Media', tone: 'med', status: 'OPEN'
      },
      {
        id: 't-credit-331', type: 'CREDIT', folio: 'SO-331', title: 'Crédito · SO-331',
        summary: 'Pedido supera exposición de crédito del cliente Norte SA.',
        requester: 'Luis Vega', org: 'ACME · Ventas', amount: '$310,000 MXN',
        step: 'Crédito / Finanzas', age: '3 h', process: 'erp.ar.credit_exception',
        priority: 'Alta', tone: 'high', status: 'OPEN'
      },
      {
        id: 't-pay-77', type: 'PAY', folio: 'PT-77', title: 'Pago · PT-77',
        summary: 'Propuesta de pago sobre umbral. Requiere doble control (preparador ≠ aprobador).',
        requester: 'Tesorería', org: 'ACME · Tesorería', amount: '$520,000 MXN',
        step: '2º aprobador pagos', age: '2 días', process: 'erp.ap.payment_dual',
        priority: 'Media', tone: 'med', status: 'OPEN'
      },
      {
        id: 't-pr-901', type: 'PR', folio: 'RQ-901', title: 'RQ-901 · Servicios TI',
        summary: 'Requisición de licencias. Ya aprobada en demo.',
        requester: 'Sistemas', org: 'ACME · TI', amount: '$18,400 MXN',
        step: 'Aprobado', age: '—', process: 'erp.pr.approve',
        priority: 'Baja', tone: 'low', status: 'DONE', decision: 'APPROVED',
        comment: 'Presupuesto TI autorizado.'
      },
      {
        id: 't-pay-55', type: 'PAY', folio: 'PT-55', title: 'Pago · PT-55',
        summary: 'Propuesta rechazada por falta de soporte fiscal del proveedor.',
        requester: 'Tesorería', org: 'ACME · Tesorería', amount: '$87,900 MXN',
        step: 'Rechazado', age: '—', process: 'erp.ap.payment_dual',
        priority: 'Media', tone: 'med', status: 'DONE', decision: 'REJECTED',
        comment: 'Falta CFDI y constancia de situación fiscal vigente.'
      }
    ],
    'compras.acme': [
      {
        id: 't-pr-220', type: 'PR', folio: 'RQ-220', title: 'RQ-220 · Empaques',
        summary: 'Requisición de empaques industriales pendiente de revisión compras.',
        requester: 'Almacén Norte', org: 'ACME · Operaciones', amount: '$12,800 MXN',
        step: 'Compras', age: '6 h', process: 'erp.pr.approve',
        priority: 'Media', tone: 'med', status: 'OPEN'
      },
      {
        id: 't-oc-1038', type: 'OC', folio: 'OC-1038', title: 'OC-1038 · Tornillería',
        summary: 'OC de consumo recurrente. Revisión de lead comprador.',
        requester: 'Carlos López', org: 'ACME · Compras', amount: '$6,450 MXN',
        step: 'Lead compras', age: '1 día', process: 'erp.po.approve',
        priority: 'Baja', tone: 'low', status: 'OPEN'
      },
      {
        id: 't-pr-188', type: 'PR', folio: 'RQ-188', title: 'RQ-188 · Uniformes',
        summary: 'Requisición rechazada por fuera de política de compra.',
        requester: 'RH', org: 'ACME · RH', amount: '$9,200 MXN',
        step: 'Rechazado', age: '—', process: 'erp.pr.approve',
        priority: 'Baja', tone: 'low', status: 'DONE', decision: 'REJECTED',
        comment: 'Usar proveedor autorizado del catálogo marco.'
      }
    ]
  };

  const DEMO_COMPRAS = [
    {
      id: 'rq-220', type: 'RQ', folio: 'RQ-220', title: 'Empaques corrugado Q4',
      summary: 'Cajas y separadores para línea de ensamble.',
      requester: 'Producción', org: 'ACME · Operaciones', vendor: '—',
      amount: '$38,400 MXN', date: '2026-11-10', status: 'PENDING',
      bandejaTaskId: 't-rq-220',
      lines: [
        { desc: 'Caja corrugada 40x30', qty: 800, amount: '$24,000' },
        { desc: 'Separador cartón', qty: 800, amount: '$14,400' }
      ]
    },
    {
      id: 'rq-218', type: 'RQ', folio: 'RQ-218', title: 'Consumibles taller',
      summary: 'Guantes, lijas y solvente menor.',
      requester: 'Mantenimiento', org: 'ACME · Mantenimiento', vendor: '—',
      amount: '$6,850 MXN', date: '2026-11-08', status: 'DRAFT',
      lines: [
        { desc: 'Guante nitrilo M', qty: 40, amount: '$2,400' },
        { desc: 'Lija grano 120', qty: 60, amount: '$1,850' },
        { desc: 'Solvente 4 L', qty: 8, amount: '$2,600' }
      ]
    },
    {
      id: 'rq-210', type: 'RQ', folio: 'RQ-210', title: 'Uniformes temporada',
      summary: 'Playeras y pantalón industrial.',
      requester: 'RH', org: 'ACME · RH', vendor: '—',
      amount: '$22,100 MXN', date: '2026-11-05', status: 'APPROVED',
      lines: [
        { desc: 'Playera industrial L', qty: 30, amount: '$9,000' },
        { desc: 'Pantalón cargo 34', qty: 30, amount: '$13,100' }
      ]
    },
    {
      id: 'oc-1042', type: 'OC', folio: 'OC-1042', title: 'ACME Aceros · placa',
      summary: 'Placa acero al carbono según cotización C-991.',
      requester: 'Compras', org: 'ACME · Compras', vendor: 'ACME Aceros SA',
      amount: '$248,000 MXN', date: '2026-11-11', status: 'PENDING',
      bandejaTaskId: 't-oc-1042',
      lines: [
        { desc: 'Placa 1/2\" ASTM A36', qty: 12, amount: '$180,000' },
        { desc: 'Corte y embalaje', qty: 1, amount: '$68,000' }
      ]
    },
    {
      id: 'oc-1038', type: 'OC', folio: 'OC-1038', title: 'Empaques del Norte',
      summary: 'OC abierta por recepción parcial.',
      requester: 'Compras', org: 'ACME · Compras', vendor: 'Empaques del Norte',
      amount: '$41,200 MXN', date: '2026-11-07', status: 'PARTIAL',
      lines: [
        { desc: 'Cinta fleje', qty: 100, amount: '$12,000' },
        { desc: 'Esquineros', qty: 500, amount: '$29,200' }
      ]
    },
    {
      id: 'oc-1020', type: 'OC', folio: 'OC-1020', title: 'Servicios de calibración',
      summary: 'OC cerrada · servicio recibido.',
      requester: 'Calidad', org: 'ACME · Calidad', vendor: 'Metrología MX',
      amount: '$15,600 MXN', date: '2026-10-28', status: 'CLOSED',
      lines: [
        { desc: 'Calibración báscula', qty: 2, amount: '$9,600' },
        { desc: 'Certificados', qty: 2, amount: '$6,000' }
      ]
    }
  ];

  const CATALOG_DEFS = [
    { id: 'CURRENCY', group: 'OPS', name: 'Monedas', desc: 'Moneda funcional y monedas de transacción', editable: true },
    { id: 'UOM', group: 'OPS', name: 'Unidades de medida', desc: 'Cantidades en compras, inventario y facturas', editable: true },
    { id: 'PAYMENT_TERMS', group: 'OPS', name: 'Condiciones de pago', desc: 'Plazos NET / contado para OC y CxP/CxC', editable: true },
    { id: 'TAX', group: 'OPS', name: 'Impuestos', desc: 'Traslado IVA y exentos en líneas', editable: true },
    { id: 'DOC_TYPE', group: 'OPS', name: 'Tipos de documento', desc: 'Clasificación de expediente y adjuntos', editable: true },
    { id: 'SAT_USO_CFDI', group: 'SAT', name: 'Uso CFDI', desc: 'c_UsoCFDI · solo lectura SAT', editable: false },
    { id: 'SAT_FORMA_PAGO', group: 'SAT', name: 'Forma de pago', desc: 'c_FormaPago · solo lectura SAT', editable: false },
    { id: 'SAT_REGIMEN', group: 'SAT', name: 'Régimen fiscal', desc: 'c_RegimenFiscal · solo lectura SAT', editable: false }
  ];

  const DEMO_CATALOG_ITEMS = {
    CURRENCY: [
      { code: 'MXN', name: 'Peso mexicano', active: true },
      { code: 'USD', name: 'Dólar estadounidense', active: true }
    ],
    UOM: [
      { code: 'PZA', name: 'Pieza', active: true },
      { code: 'KG', name: 'Kilogramo', active: true },
      { code: 'M', name: 'Metro', active: true },
      { code: 'LT', name: 'Litro', active: true },
      { code: 'SERV', name: 'Servicio', active: true },
      { code: 'HRA', name: 'Hora', active: false }
    ],
    PAYMENT_TERMS: [
      { code: 'CONTADO', name: 'Contado', active: true },
      { code: 'NET15', name: 'Neto 15 días', active: true },
      { code: 'NET30', name: 'Neto 30 días', active: true },
      { code: 'NET45', name: 'Neto 45 días', active: true }
    ],
    TAX: [
      { code: 'IVA16', name: 'IVA 16%', active: true },
      { code: 'IVA0', name: 'IVA 0%', active: true },
      { code: 'EXENTO', name: 'Exento', active: true }
    ],
    DOC_TYPE: [
      { code: 'COT', name: 'Cotización', active: true },
      { code: 'OC', name: 'Orden de compra', active: true },
      { code: 'FACT', name: 'Factura', active: true },
      { code: 'CFDI_PDF', name: 'CFDI PDF', active: true },
      { code: 'CFDI_XML', name: 'CFDI XML', active: true },
      { code: 'REC', name: 'Recepción', active: true },
      { code: 'CONTRATO', name: 'Contrato', active: true },
      { code: 'OTRO', name: 'Otro', active: true }
    ],
    SAT_USO_CFDI: [
      { code: 'G01', name: 'Adquisición de mercancías', active: true },
      { code: 'G03', name: 'Gastos en general', active: true },
      { code: 'I04', name: 'Equipo de cómputo y accesorios', active: true },
      { code: 'S01', name: 'Sin efectos fiscales', active: true },
      { code: 'CP01', name: 'Pagos', active: true }
    ],
    SAT_FORMA_PAGO: [
      { code: '01', name: 'Efectivo', active: true },
      { code: '02', name: 'Cheque nominativo', active: true },
      { code: '03', name: 'Transferencia electrónica de fondos', active: true },
      { code: '04', name: 'Tarjeta de crédito', active: true },
      { code: '28', name: 'Tarjeta de débito', active: true },
      { code: '99', name: 'Por definir', active: true }
    ],
    SAT_REGIMEN: [
      { code: '601', name: 'General de Ley Personas Morales', active: true },
      { code: '612', name: 'Personas Físicas con Actividades Empresariales y Profesionales', active: true },
      { code: '626', name: 'Régimen Simplificado de Confianza', active: true },
      { code: '616', name: 'Sin obligaciones fiscales', active: true }
    ]
  };

  const IAM_MODULES = [
    { code: 'core.shell', name: 'Inicio', area: 'Plataforma' },
    { code: 'core.workflow', name: 'Bandeja de aprobación', area: 'Plataforma' },
    { code: 'core.catalog', name: 'Catálogos', area: 'Administración' },
    { code: 'core.iam', name: 'Usuarios y permisos', area: 'Administración' },
    { code: 'core.document', name: 'Documentos', area: 'Plataforma' },
    { code: 'core.audit', name: 'Auditoría', area: 'Plataforma' },
    { code: 'core.report', name: 'Reportes', area: 'Plataforma' },
    { code: 'erp.procurement', name: 'Compras', area: 'Operación' },
    { code: 'erp.inventory', name: 'Inventarios', area: 'Operación' },
    { code: 'erp.ar', name: 'Ventas y cuentas por cobrar', area: 'Operación' },
    { code: 'erp.ap', name: 'Cuentas por pagar', area: 'Finanzas' },
    { code: 'erp.billing', name: 'Facturación', area: 'Finanzas' },
    { code: 'erp.accounting', name: 'Contabilidad', area: 'Finanzas' },
    { code: 'erp.treasury', name: 'Tesorería', area: 'Finanzas' }
  ];

  const moduleLabel = (code) => (IAM_MODULES.find((m) => m.code === code) || {}).name || code;

  const DEMO_IAM_ROLES = [
    {
      code: 'ADM', name: 'Administrador',
      desc: 'Usuarios, catálogos, organización y lectura amplia.',
      permissions: ['Lectura general', 'Escritura general', 'Administrar IAM', 'Administrar catálogos']
    },
    {
      code: 'BUY', name: 'Compras',
      desc: 'Requisiciones, OC y seguimiento de recepción.',
      permissions: ['Leer compras', 'Escribir compras', 'Leer inventarios', 'Aprobar en bandeja']
    },
    {
      code: 'AP', name: 'Cuentas por pagar',
      desc: 'Facturas proveedor, match y propuestas de pago.',
      permissions: ['Leer CxP', 'Escribir CxP', 'Contabilizar CxP', 'Aprobar en bandeja']
    },
    {
      code: 'TRE', name: 'Tesorería',
      desc: 'Ejecución de pagos y conciliación (ejecutor).',
      permissions: ['Leer tesorería', 'Ejecutar pagos', 'Aprobar en bandeja']
    },
    {
      code: 'APPR', name: 'Aprobador',
      desc: 'Bandeja de aprobaciones por umbral.',
      permissions: ['Aprobar en bandeja', 'Lectura general']
    }
  ];

  const DEMO_LEGAL_ENTITIES = [
    { id: 'le-acme', name: 'ACME Industrial MX' },
    { id: 'le-norte', name: 'ACME Norte SA' }
  ];

  const DEMO_ORG_UNITS = [
    { id: 'ou-dir', legalEntityId: 'le-acme', name: 'Dirección general' },
    { id: 'ou-com', legalEntityId: 'le-acme', name: 'Compras' },
    { id: 'ou-fin', legalEntityId: 'le-acme', name: 'Finanzas' },
    { id: 'ou-ops', legalEntityId: 'le-norte', name: 'Operaciones Norte' }
  ];

  const DEMO_IAM_USERS = [
    {
      username: 'admin.acme', displayName: 'Administrador ACME', email: 'admin@acme.mx',
      role: 'ADM', status: 'ACTIVE',
      legalEntityId: 'le-acme', orgUnitId: 'ou-dir',
      lastAccessAt: '2026-11-12T15:40:00Z', mustChangePassword: false, tempPassword: null,
      modules: IAM_MODULES.map((m) => m.code)
    },
    {
      username: 'compras.acme', displayName: 'Compras ACME', email: 'compras@acme.mx',
      role: 'BUY', status: 'ACTIVE',
      legalEntityId: 'le-acme', orgUnitId: 'ou-com',
      lastAccessAt: '2026-11-11T22:15:00Z', mustChangePassword: false, tempPassword: null,
      modules: ['core.shell', 'core.workflow', 'core.catalog', 'erp.procurement', 'erp.inventory']
    },
    {
      username: 'cxp.acme', displayName: 'CxP ACME', email: 'cxp@acme.mx',
      role: 'AP', status: 'ACTIVE',
      legalEntityId: 'le-acme', orgUnitId: 'ou-fin',
      lastAccessAt: '2026-11-10T18:05:00Z', mustChangePassword: true, tempPassword: 'Tmp#CxP7k',
      modules: ['core.shell', 'core.workflow', 'erp.ap', 'erp.treasury', 'core.audit']
    },
    {
      username: 'gerente.acme', displayName: 'Gerente ACME', email: 'gerente@acme.mx',
      role: 'APPR', status: 'LOCKED',
      legalEntityId: 'le-norte', orgUnitId: 'ou-ops',
      lastAccessAt: null, mustChangePassword: false, tempPassword: null,
      modules: ['core.shell', 'core.workflow', 'erp.procurement', 'core.report']
    }
  ];

  const DEMO_ROLE_MODULES = {
    ADM: IAM_MODULES.map((m) => m.code),
    BUY: ['core.shell', 'core.workflow', 'core.catalog', 'erp.procurement', 'erp.inventory'],
    AP: ['core.shell', 'core.workflow', 'erp.ap', 'erp.treasury', 'core.audit'],
    TRE: ['core.shell', 'core.workflow', 'erp.treasury', 'erp.ap', 'core.audit'],
    APPR: ['core.shell', 'core.workflow', 'erp.procurement', 'core.report']
  };

  const DEMO_USER_BITACORA = {
    'admin.acme': [
      { title: 'Actualización de módulos', detail: 'Agregó acceso a Reportes y Auditoría.', actor: 'admin.acme', at: '2026-11-12T15:40:00Z' },
      { title: 'Inicio de sesión', detail: 'Acceso exitoso desde sesión local demo.', actor: 'SISTEMA', at: '2026-11-12T15:40:00Z' },
      { title: 'Alta de usuario', detail: 'Creó la cuenta cxp.acme con rol Cuentas por pagar.', actor: 'admin.acme', at: '2026-11-10T17:20:00Z' }
    ],
    'compras.acme': [
      { title: 'Aprobación en bandeja', detail: 'Aprobó RQ-220 · Empaques.', actor: 'compras.acme', at: '2026-11-11T22:10:00Z' },
      { title: 'Inicio de sesión', detail: 'Acceso exitoso.', actor: 'SISTEMA', at: '2026-11-11T22:15:00Z' },
      { title: 'Actualización de alcance', detail: 'Unidad organizacional: Compras.', actor: 'admin.acme', at: '2026-11-09T14:02:00Z' },
      { title: 'Alta de cuenta', detail: 'Cuenta creada con rol Compras.', actor: 'SISTEMA', at: '2026-11-08T11:00:00Z' }
    ],
    'cxp.acme': [
      { title: 'Restablecimiento de contraseña', detail: 'Se generó clave temporal · cambio pendiente al entrar.', actor: 'admin.acme', at: '2026-11-12T16:05:00Z' },
      { title: 'Aprobación en bandeja', detail: 'Resolvió excepción de match FP-889.', actor: 'cxp.acme', at: '2026-11-10T18:00:00Z' },
      { title: 'Inicio de sesión', detail: 'Acceso exitoso.', actor: 'SISTEMA', at: '2026-11-10T18:05:00Z' },
      { title: 'Alta de cuenta', detail: 'Cuenta creada con rol Cuentas por pagar.', actor: 'admin.acme', at: '2026-11-07T09:30:00Z' }
    ],
    'gerente.acme': [
      { title: 'Bloqueo de cuenta', detail: 'Cuenta bloqueada por administrador.', actor: 'admin.acme', at: '2026-11-11T12:00:00Z' },
      { title: 'Actualización de roles', detail: 'Asignó rol Aprobador.', actor: 'admin.acme', at: '2026-11-06T10:15:00Z' },
      { title: 'Alta de cuenta', detail: 'Cuenta creada inactiva hasta comunicar credenciales.', actor: 'SISTEMA', at: '2026-11-06T10:12:00Z' }
    ]
  };

  let user = null;
  try {
    user = JSON.parse(sessionStorage.getItem('erp_user') || 'null');
  } catch {
    user = null;
  }
  if (!user) {
    user = {
      username: 'admin.acme',
      displayName: 'Administrador ACME',
      companyName: 'Empresa demo'
    };
  }

  const userKey = user.username === 'compras.acme' ? 'compras.acme' : 'admin.acme';
  const home = DEMO_HOME[userKey];

  const TASKS_VERSION = '2';
  const loadTasks = () => {
    try {
      const ver = sessionStorage.getItem(TASKS_KEY + ':ver:' + userKey);
      const raw = sessionStorage.getItem(TASKS_KEY + ':' + userKey);
      if (raw && ver === TASKS_VERSION) return JSON.parse(raw);
    } catch { /* seed */ }
    const seed = DEMO_TASKS[userKey].map((t) => ({ ...t }));
    sessionStorage.setItem(TASKS_KEY + ':' + userKey, JSON.stringify(seed));
    sessionStorage.setItem(TASKS_KEY + ':ver:' + userKey, TASKS_VERSION);
    return seed;
  };
  let tasks = loadTasks();
  const saveTasks = () => sessionStorage.setItem(TASKS_KEY + ':' + userKey, JSON.stringify(tasks));

  const CATS_KEY = 'erp_catalog_items';
  const CATS_VERSION = '1';
  const loadCatalogItems = () => {
    try {
      const ver = sessionStorage.getItem(CATS_KEY + ':ver');
      const raw = sessionStorage.getItem(CATS_KEY);
      if (raw && ver === CATS_VERSION) return JSON.parse(raw);
    } catch { /* seed */ }
    const seed = {};
    Object.keys(DEMO_CATALOG_ITEMS).forEach((k) => {
      seed[k] = DEMO_CATALOG_ITEMS[k].map((it) => ({ ...it }));
    });
    sessionStorage.setItem(CATS_KEY, JSON.stringify(seed));
    sessionStorage.setItem(CATS_KEY + ':ver', CATS_VERSION);
    return seed;
  };
  let catalogItems = loadCatalogItems();
  const saveCatalogItems = () => sessionStorage.setItem(CATS_KEY, JSON.stringify(catalogItems));
  let selectedCatalogId = null;
  let editingCatCode = null;

  const IAM_KEY = 'erp_iam_state';
  const IAM_VERSION = '2';
  const loadIamState = () => {
    try {
      const ver = sessionStorage.getItem(IAM_KEY + ':ver');
      const raw = sessionStorage.getItem(IAM_KEY);
      if (raw && ver === IAM_VERSION) return JSON.parse(raw);
    } catch { /* seed */ }
    const seed = {
      users: DEMO_IAM_USERS.map((u) => ({ ...u, modules: [...u.modules] })),
      roleModules: Object.fromEntries(
        Object.entries(DEMO_ROLE_MODULES).map(([k, v]) => [k, [...v]])
      )
    };
    sessionStorage.setItem(IAM_KEY, JSON.stringify(seed));
    sessionStorage.setItem(IAM_KEY + ':ver', IAM_VERSION);
    return seed;
  };
  let iamState = loadIamState();
  const saveIamState = () => sessionStorage.setItem(IAM_KEY, JSON.stringify(iamState));
  let iamTab = 'USERS';
  let editingUsername = null;

  const companyLabel = document.getElementById('companyLabel');
  const userLabel = document.getElementById('userLabel');
  const menuNav = document.getElementById('menuNav');
  const drawer = document.getElementById('drawer');
  const scrim = document.getElementById('scrim');
  const menuBtn = document.getElementById('menuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const kpiGrid = document.getElementById('kpiGrid');
  const moduleBlocks = document.getElementById('moduleBlocks');
  const goSearch = document.getElementById('goSearch');
  const statusLine = document.getElementById('statusLine');
  const inboxList = document.getElementById('inboxList');
  const inboxCount = document.getElementById('inboxCount');
  const alertsList = document.getElementById('alertsList');
  const greetTitle = document.getElementById('greetTitle');
  const greetSub = document.getElementById('greetSub');
  const todayLabel = document.getElementById('todayLabel');
  const companyPill = document.getElementById('companyPill');
  const rolePill = document.getElementById('rolePill');
  const pages = {
    dashboard: document.querySelector('[data-page="dashboard"]'),
    bandeja: document.querySelector('[data-page="bandeja"]'),
    catalogos: document.querySelector('[data-page="catalogos"]'),
    usuarios: document.querySelector('[data-page="usuarios"]'),
    compras: document.querySelector('[data-page="compras"]'),
    ops: document.querySelector('[data-page="ops"]'),
    stub: document.querySelector('[data-page="stub"]')
  };
  let comprasTab = 'RQ';
  let selectedComprasId = null;
  const comprasSearch = document.getElementById('comprasSearch');
  const comprasStatus = document.getElementById('comprasStatus');
  let opsRoute = null;
  let opsTab = null;
  let selectedOpsId = null;
  const opsSearch = document.getElementById('opsSearch');
  const opsStatus = document.getElementById('opsStatus');
  const opsTabs = document.getElementById('opsTabs');
  const backHomeFromUsuarios = document.getElementById('backHomeFromUsuarios');
  const iamUserBody = document.getElementById('iamUserBody');
  const iamUserSearch = document.getElementById('iamUserSearch');
  const iamUserStatus = document.getElementById('iamUserStatus');
  const iamUserRoleFilter = document.getElementById('iamUserRoleFilter');
  const iamUserFilters = document.getElementById('iamUserFilters');
  const iamUsersPanel = document.getElementById('iamUsersPanel');
  const iamRolesPanel = document.getElementById('iamRolesPanel');
  const iamModulesPanel = document.getElementById('iamModulesPanel');
  const bitacoraPanel = document.getElementById('bitacoraPanel');
  const bitacoraScrim = document.getElementById('bitacoraScrim');
  const bitacoraTimeline = document.getElementById('bitacoraTimeline');
  const bitacoraResetBtn = document.getElementById('bitacoraResetBtn');
  let bitacoraUsername = null;
  let selectedRoleCode = DEMO_IAM_ROLES[0] ? DEMO_IAM_ROLES[0].code : null;
  let iamMenuUsername = null;
  const iamRowMenu = document.getElementById('iamRowMenu');
  const userModal = document.getElementById('userModal');
  const ICON_KEBAB = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>';
  const ICON_EDIT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  const ICON_LOG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9"/><polyline points="3 3 3 12 12 12"/></svg>';
  const ICON_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
  const ICON_LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
  const ICON_UNLOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>';
  const userModalScrim = document.getElementById('userModalScrim');
  const userFormUsername = document.getElementById('userFormUsername');
  const userFormName = document.getElementById('userFormName');
  const userFormEmail = document.getElementById('userFormEmail');
  const userFormRole = document.getElementById('userFormRole');
  const userFormLegalEntity = document.getElementById('userFormLegalEntity');
  const userFormOrgUnit = document.getElementById('userFormOrgUnit');
  const userFormActive = document.getElementById('userFormActive');
  const userFormMustChange = document.getElementById('userFormMustChange');
  const userFormModules = document.getElementById('userFormModules');
  const userFormMsg = document.getElementById('userFormMsg');
  const userLastAccessNote = document.getElementById('userLastAccessNote');
  const userMenuPreview = document.getElementById('userMenuPreview');
  const userMenuPreviewHint = document.getElementById('userMenuPreviewHint');
  const btnApplyRoleModules = document.getElementById('btnApplyRoleModules');
  const confirmModal = document.getElementById('confirmModal');
  const confirmModalScrim = document.getElementById('confirmModalScrim');
  const confirmModalTitle = document.getElementById('confirmModalTitle');
  const confirmModalText = document.getElementById('confirmModalText');
  const confirmModalHint = document.getElementById('confirmModalHint');
  const confirmModalOk = document.getElementById('confirmModalOk');
  let confirmAction = null;
  const stubTitle = document.getElementById('stubTitle');
  const backHomeBtn = document.getElementById('backHomeBtn');
  const backHomeFromBandeja = document.getElementById('backHomeFromBandeja');
  const backHomeFromCatalogos = document.getElementById('backHomeFromCatalogos');
  const catalogHub = document.getElementById('catalogHub');
  const catalogDetail = document.getElementById('catalogDetail');
  const catOpsGrid = document.getElementById('catOpsGrid');
  const catSatGrid = document.getElementById('catSatGrid');
  const catItemBody = document.getElementById('catItemBody');
  const catItemSearch = document.getElementById('catItemSearch');
  const catActiveFilter = document.getElementById('catActiveFilter');
  const btnNewCatItem = document.getElementById('btnNewCatItem');
  const catModal = document.getElementById('catModal');
  const catModalScrim = document.getElementById('catModalScrim');
  const catFormCode = document.getElementById('catFormCode');
  const catFormName = document.getElementById('catFormName');
  const catFormActive = document.getElementById('catFormActive');
  const catFormMsg = document.getElementById('catFormMsg');
  const bandejaList = document.getElementById('bandejaList');
  const bandejaCount = document.getElementById('bandejaCount');
  const bandejaListTitle = document.getElementById('bandejaListTitle');
  const filterType = document.getElementById('filterType');
  const filterSearch = document.getElementById('filterSearch');
  const bandejaDetailEmpty = document.getElementById('bandejaDetailEmpty');
  const bandejaDetailBody = document.getElementById('bandejaDetailBody');
  const decisionComment = document.getElementById('decisionComment');
  const decisionMsg = document.getElementById('decisionMsg');
  const detailActions = document.getElementById('detailActions');
  const openDecisionBlock = document.getElementById('openDecisionBlock');
  const btnApprove = document.getElementById('btnApprove');
  const btnReject = document.getElementById('btnReject');
  const btnViewDoc = document.getElementById('btnViewDoc');
  const btnDetalle = document.getElementById('btnDetalle');
  const txModal = document.getElementById('txModal');
  const txModalScrim = document.getElementById('txModalScrim');

  let bandejaTab = 'OPEN';
  let selectedTaskId = null;

  const decisionLabel = (task) => {
    if (task.decision === 'APPROVED') return 'Aprobada';
    if (task.decision === 'REJECTED') return 'Rechazada';
    return task.status === 'DONE' ? 'Completada' : 'Pendiente';
  };

  const setTxModal = (open) => {
    txModal.hidden = !open;
    txModalScrim.hidden = !open;
    requestAnimationFrame(() => {
      txModal.classList.toggle('is-open', open);
      txModalScrim.classList.toggle('is-open', open);
    });
    if (!open) {
      txModal.classList.remove('is-open');
      txModalScrim.classList.remove('is-open');
    }
  };

  const openTxModal = (task) => {
    if (!task) return;
    document.getElementById('txModalTitle').textContent = task.title;
    document.getElementById('txType').textContent = task.type;
    const dec = document.getElementById('txDecision');
    dec.textContent = decisionLabel(task);
    dec.className = 'tag ' + (task.decision === 'REJECTED' ? 'high' : task.decision === 'APPROVED' ? 'ok' : task.tone);
    document.getElementById('txSummary').textContent = task.summary;
    document.getElementById('txFolio').textContent = task.folio;
    document.getElementById('txPriority').textContent = task.priority;
    document.getElementById('txRequester').textContent = task.requester;
    document.getElementById('txOrg').textContent = task.org;
    document.getElementById('txAmount').textContent = task.amount;
    document.getElementById('txStep').textContent = task.step;
    document.getElementById('txProcess').textContent = task.process;
    document.getElementById('txStatus').textContent = decisionLabel(task);
    document.getElementById('txComment').textContent = task.comment || 'Sin comentario';
    setTxModal(true);
  };

  const firstName = (user.displayName || user.username || 'Usuario').split(/\s+/)[0];
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches';
  todayLabel.textContent = new Date().toLocaleDateString('es-MX', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  greetTitle.textContent = hello + ', ' + firstName;
  greetSub.textContent = 'Resumen del día · solo ves lo permitido para tu perfil.';
  companyLabel.textContent = user.companyName || user.companyCode || 'Empresa';
  userLabel.textContent = user.displayName || user.username || 'Usuario';
  companyPill.textContent = user.companyName || 'Empresa';
  rolePill.textContent = home.roleLabel;

  const setDrawer = (open) => {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    scrim.hidden = !open;
    requestAnimationFrame(() => scrim.classList.toggle('is-open', open));
  };

  const hideAllPages = () => {
    Object.values(pages).forEach((p) => { if (p) p.hidden = true; });
  };

  const setActiveRoute = (route) => {
    menuNav.querySelectorAll('.menu-link').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.route === route);
    });
  };

  const showDashboard = () => {
    hideAllPages();
    pages.dashboard.hidden = false;
    document.title = 'ERP · Inicio';
    setActiveRoute('/dashboard');
  };

  const showBandeja = (taskId) => {
    hideAllPages();
    pages.bandeja.hidden = false;
    document.title = 'ERP · Bandeja de aprobación';
    setActiveRoute('/bandeja');
    setDrawer(false);
    if (taskId) selectedTaskId = taskId;
    renderBandeja();
  };

  const showCatalogos = (catalogId) => {
    hideAllPages();
    pages.catalogos.hidden = false;
    document.title = 'ERP · Catálogos';
    setActiveRoute('/catalogos');
    setDrawer(false);
    if (catalogId) {
      selectedCatalogId = catalogId;
      showCatalogDetail();
    } else {
      selectedCatalogId = null;
      showCatalogHub();
    }
  };

  const showUsuarios = () => {
    hideAllPages();
    pages.usuarios.hidden = false;
    document.title = 'ERP · Usuarios y permisos';
    setActiveRoute('/usuarios');
    setDrawer(false);
    renderIam();
  };

  const comprasStatusMeta = (status) => {
    const map = {
      DRAFT: { label: 'Borrador', tone: 'info' },
      PENDING: { label: 'En aprobación', tone: 'high' },
      APPROVED: { label: 'Aprobado', tone: 'ok' },
      REJECTED: { label: 'Rechazado', tone: 'high' },
      OPEN: { label: 'Abierta', tone: 'info' },
      PARTIAL: { label: 'Parcial', tone: 'med' },
      CLOSED: { label: 'Cerrada', tone: 'ok' }
    };
    return map[status] || { label: status || '—', tone: 'info' };
  };

  const filteredComprasDocs = () => {
    const q = (comprasSearch.value || '').trim().toLowerCase();
    const st = comprasStatus.value;
    return DEMO_COMPRAS.filter((d) => {
      if (d.type !== comprasTab) return false;
      if (st && d.status !== st) return false;
      if (q) {
        const hay = [d.folio, d.title, d.requester, d.vendor, d.summary].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const renderComprasDetail = (doc) => {
    const empty = document.getElementById('comprasDetailEmpty');
    const body = document.getElementById('comprasDetailBody');
    if (!doc) {
      empty.hidden = false;
      body.hidden = true;
      return;
    }
    empty.hidden = true;
    body.hidden = false;
    const st = comprasStatusMeta(doc.status);
    document.getElementById('comprasDocType').textContent = doc.type;
    const statusEl = document.getElementById('comprasDocStatus');
    statusEl.textContent = st.label;
    statusEl.className = 'tag ' + st.tone;
    document.getElementById('comprasDocFolio').textContent = doc.folio;
    document.getElementById('comprasDocSummary').textContent = doc.summary;
    document.getElementById('comprasDocRequester').textContent = doc.requester;
    document.getElementById('comprasDocOrg').textContent = doc.org;
    document.getElementById('comprasDocVendor').textContent = doc.vendor || '—';
    document.getElementById('comprasDocAmount').textContent = doc.amount;
    document.getElementById('comprasDocDate').textContent = formatLastAccess(doc.date + 'T12:00:00Z').replace(/,.*/, '') || doc.date;
    document.getElementById('comprasDocLines').textContent = String((doc.lines || []).length);
    document.getElementById('comprasLinesBody').innerHTML = (doc.lines || []).map((ln, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${ln.desc}</td>
        <td>${ln.qty}</td>
        <td>${ln.amount}</td>
      </tr>
    `).join('');
    const btnSend = document.getElementById('btnComprasSend');
    const btnBandeja = document.getElementById('btnComprasOpenBandeja');
    btnSend.hidden = doc.status !== 'DRAFT';
    btnBandeja.hidden = !doc.bandejaTaskId;
    document.getElementById('comprasDocNote').textContent =
      doc.type === 'RQ'
        ? 'La requisición alimenta la OC tras aprobación (demo).'
        : 'La recepción parcial/cierre se verá en Inventarios en una fase posterior.';
  };

  const renderCompras = () => {
    const list = filteredComprasDocs();
    document.getElementById('comprasListTitle').textContent =
      comprasTab === 'RQ' ? 'Requisiciones' : 'Órdenes de compra';
    document.getElementById('comprasCount').textContent = String(list.length);
    document.getElementById('btnNewComprasDoc').textContent =
      comprasTab === 'RQ' ? 'Nueva requisición' : 'Nueva OC';
    const box = document.getElementById('comprasList');
    if (!list.length) {
      box.innerHTML = '<p class="empty">No hay documentos con estos filtros.</p>';
      if (!list.some((d) => d.id === selectedComprasId)) {
        selectedComprasId = null;
        renderComprasDetail(null);
      }
      return;
    }
    if (!selectedComprasId || !list.some((d) => d.id === selectedComprasId)) {
      selectedComprasId = list[0].id;
    }
    box.innerHTML = list.map((d) => {
      const st = comprasStatusMeta(d.status);
      const active = d.id === selectedComprasId;
      return `
        <button type="button" class="inbox-item linkish ${active ? 'is-active' : ''}" data-compras-id="${d.id}">
          <div class="inbox-item-top">
            <strong>${d.folio}</strong>
            <span class="tag ${st.tone}">${st.label}</span>
          </div>
          <div class="muted">${d.title}</div>
          <div class="muted">${d.amount} · ${d.requester}</div>
        </button>
      `;
    }).join('');
    box.querySelectorAll('[data-compras-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedComprasId = btn.dataset.comprasId;
        renderCompras();
      });
    });
    renderComprasDetail(DEMO_COMPRAS.find((d) => d.id === selectedComprasId) || null);
  };

  const setComprasTab = (tab) => {
    comprasTab = tab;
    selectedComprasId = null;
    document.querySelectorAll('[data-compras-tab]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.comprasTab === tab);
    });
    // Ajusta opciones de estado según pestaña
    const rqStates = ['DRAFT', 'PENDING', 'APPROVED', 'REJECTED'];
    const ocStates = ['PENDING', 'OPEN', 'PARTIAL', 'CLOSED', 'APPROVED', 'REJECTED'];
    const allowed = tab === 'RQ' ? rqStates : ocStates;
    [...comprasStatus.options].forEach((opt) => {
      if (!opt.value) return;
      opt.hidden = !allowed.includes(opt.value);
    });
    if (comprasStatus.value && !allowed.includes(comprasStatus.value)) {
      comprasStatus.value = '';
    }
    renderCompras();
  };

  const showCompras = (docId) => {
    hideAllPages();
    pages.compras.hidden = false;
    document.title = 'ERP · Compras';
    setActiveRoute('/compras');
    setDrawer(false);
    if (docId) {
      const doc = DEMO_COMPRAS.find((d) => d.id === docId || d.folio === docId);
      if (doc) {
        comprasTab = doc.type;
        selectedComprasId = doc.id;
        setComprasTab(doc.type);
        return;
      }
    }
    setComprasTab(comprasTab);
  };

  const currentOpsMod = () => (window.ErpOpsModules && window.ErpOpsModules.get(opsRoute)) || null;

  const filteredOpsItems = () => {
    const mod = currentOpsMod();
    if (!mod) return [];
    const q = (opsSearch.value || '').trim().toLowerCase();
    const st = opsStatus.value;
    return (mod.items || []).filter((d) => {
      if (opsTab && d.tab !== opsTab) return false;
      if (st && d.status !== st) return false;
      if (q) {
        const hay = [d.folio, d.title, d.summary, d.party, d.org].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const renderOpsDetail = (doc) => {
    const empty = document.getElementById('opsDetailEmpty');
    const body = document.getElementById('opsDetailBody');
    const mod = currentOpsMod();
    if (!doc || !mod) {
      empty.hidden = false;
      body.hidden = true;
      return;
    }
    empty.hidden = true;
    body.hidden = false;
    const st = window.ErpOpsModules.statusMeta(doc.status);
    document.getElementById('opsDocType').textContent = doc.type || '—';
    const statusEl = document.getElementById('opsDocStatus');
    statusEl.textContent = st.label;
    statusEl.className = 'tag ' + st.tone;
    document.getElementById('opsDocFolio').textContent = doc.folio;
    document.getElementById('opsDocSummary').textContent = doc.summary;
    document.getElementById('opsDocGrid').innerHTML = (mod.fields || []).map((f) => `
      <div><dt>${f.label}</dt><dd>${doc[f.key] || '—'}</dd></div>
    `).join('');
    document.getElementById('opsLinesTitle').textContent = mod.linesTitle || 'Detalle';
    const cols = window.ErpOpsModules.lineCols;
    document.getElementById('opsLinesHead').innerHTML =
      '<tr><th>#</th>' + cols.map((c) => `<th>${c.label}</th>`).join('') + '</tr>';
    document.getElementById('opsLinesBody').innerHTML = (doc.lines || []).map((ln, i) => `
      <tr>
        <td>${i + 1}</td>
        ${cols.map((c) => `<td>${ln[c.key] != null ? ln[c.key] : '—'}</td>`).join('')}
      </tr>
    `).join('');
    const btnPrimary = document.getElementById('btnOpsPrimary');
    const btnBandeja = document.getElementById('btnOpsBandeja');
    if (mod.primaryAction === 'export') {
      btnPrimary.hidden = false;
      btnPrimary.textContent = 'Exportar eventos';
    } else if (mod.primaryAction === 'run') {
      btnPrimary.hidden = false;
      btnPrimary.textContent = 'Ejecutar reporte';
    } else if (doc.status === 'DRAFT') {
      btnPrimary.hidden = false;
      btnPrimary.textContent = 'Enviar / publicar';
    } else {
      btnPrimary.hidden = true;
    }
    btnBandeja.hidden = !doc.bandejaTaskId;
    document.getElementById('opsDocNote').textContent = mod.note || '';
  };

  const renderOps = () => {
    const mod = currentOpsMod();
    if (!mod) return;
    const list = filteredOpsItems();
    const tabMeta = (mod.tabs || []).find((t) => t.id === opsTab);
    document.getElementById('opsListTitle').textContent = (tabMeta && tabMeta.label) || 'Registros';
    document.getElementById('opsCount').textContent = String(list.length);
    document.getElementById('btnNewOpsDoc').textContent = mod.newLabel || 'Nuevo';
    const box = document.getElementById('opsList');
    if (!list.length) {
      box.innerHTML = '<p class="empty">No hay registros con estos filtros.</p>';
      selectedOpsId = null;
      renderOpsDetail(null);
      return;
    }
    if (!selectedOpsId || !list.some((d) => d.id === selectedOpsId)) {
      selectedOpsId = list[0].id;
    }
    box.innerHTML = list.map((d) => {
      const st = window.ErpOpsModules.statusMeta(d.status);
      const active = d.id === selectedOpsId;
      return `
        <button type="button" class="inbox-item linkish ${active ? 'is-active' : ''}" data-ops-id="${d.id}">
          <div class="inbox-item-top">
            <strong>${d.folio}</strong>
            <span class="tag ${st.tone}">${st.label}</span>
          </div>
          <div class="muted">${d.title}</div>
          <div class="muted">${d.amount || ''} ${d.party ? '· ' + d.party : ''}</div>
        </button>
      `;
    }).join('');
    box.querySelectorAll('[data-ops-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedOpsId = btn.dataset.opsId;
        renderOps();
      });
    });
    renderOpsDetail((mod.items || []).find((d) => d.id === selectedOpsId) || null);
  };

  const setOpsTab = (tabId) => {
    const mod = currentOpsMod();
    if (!mod) return;
    opsTab = tabId;
    selectedOpsId = null;
    opsTabs.querySelectorAll('[data-ops-tab]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.opsTab === tabId);
    });
    const statuses = [...new Set((mod.items || []).filter((i) => i.tab === tabId).map((i) => i.status))];
    const current = opsStatus.value;
    opsStatus.innerHTML = '<option value="">Todos</option>' + statuses.map((s) => {
      const meta = window.ErpOpsModules.statusMeta(s);
      return `<option value="${s}">${meta.label}</option>`;
    }).join('');
    opsStatus.value = statuses.includes(current) ? current : '';
    renderOps();
  };

  const showOpsModule = (route, docId) => {
    const mod = window.ErpOpsModules && window.ErpOpsModules.get(route);
    if (!mod) {
      showStub(route, route);
      return;
    }
    opsRoute = route;
    hideAllPages();
    pages.ops.hidden = false;
    document.title = 'ERP · ' + mod.title;
    setActiveRoute(route);
    setDrawer(false);
    document.getElementById('opsEyebrow').textContent = mod.eyebrow || 'Módulo';
    document.getElementById('opsTitle').textContent = mod.title;
    document.getElementById('opsLead').textContent = mod.lead || '';
    opsSearch.placeholder = mod.searchPlaceholder || 'Buscar…';
    opsTabs.innerHTML = (mod.tabs || []).map((t, idx) =>
      `<button type="button" class="tab ${idx === 0 ? 'is-active' : ''}" data-ops-tab="${t.id}">${t.label}</button>`
    ).join('');
    opsTabs.querySelectorAll('[data-ops-tab]').forEach((btn) => {
      btn.addEventListener('click', () => setOpsTab(btn.dataset.opsTab));
    });
    if (docId) {
      const doc = (mod.items || []).find((d) => d.id === docId || d.folio === docId);
      if (doc) {
        selectedOpsId = doc.id;
        setOpsTab(doc.tab);
        return;
      }
    }
    setOpsTab((mod.tabs && mod.tabs[0] && mod.tabs[0].id) || null);
  };

  const showStub = (label, route) => {
    if ((route || '') === '/bandeja' || (label || '').toLowerCase().includes('bandeja')) {
      showBandeja();
      return;
    }
    if ((route || '') === '/catalogos' || (label || '').toLowerCase().includes('catálogo')) {
      showCatalogos();
      return;
    }
    if ((route || '') === '/usuarios' || (label || '').toLowerCase().includes('usuario')) {
      showUsuarios();
      return;
    }
    if ((route || '') === '/compras' || (label || '').toLowerCase().includes('compra')) {
      showCompras();
      return;
    }
    if (window.ErpOpsModules && window.ErpOpsModules.get(route)) {
      showOpsModule(route);
      return;
    }
    hideAllPages();
    pages.stub.hidden = false;
    stubTitle.textContent = label || 'Módulo';
    document.title = 'ERP · ' + (label || 'Módulo');
    setActiveRoute(route);
    setDrawer(false);
  };

  const navigateTo = (label, route, taskId) => {
    if ((route || '') === '/dashboard') {
      showDashboard();
      setDrawer(false);
      return;
    }
    if ((route || '') === '/bandeja') {
      showBandeja(taskId);
      return;
    }
    if ((route || '') === '/catalogos') {
      showCatalogos();
      return;
    }
    if ((route || '') === '/usuarios') {
      showUsuarios();
      return;
    }
    if ((route || '') === '/compras') {
      showCompras();
      return;
    }
    if (window.ErpOpsModules && window.ErpOpsModules.get(route)) {
      showOpsModule(route);
      return;
    }
    showStub(label, route);
  };

  menuBtn.addEventListener('click', () => setDrawer(true));
  closeMenuBtn.addEventListener('click', () => setDrawer(false));
  scrim.addEventListener('click', () => setDrawer(false));
  logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('erp_access_token');
    sessionStorage.removeItem('erp_user');
    sessionStorage.removeItem('erp_menus');
    location.replace(LOGIN_HREF);
  });
  backHomeBtn.addEventListener('click', () => showDashboard());
  backHomeFromBandeja.addEventListener('click', () => showDashboard());
  backHomeFromCatalogos.addEventListener('click', () => showDashboard());
  backHomeFromUsuarios.addEventListener('click', () => showDashboard());
  document.getElementById('backHomeFromCompras').addEventListener('click', () => showDashboard());
  document.getElementById('backHomeFromOps').addEventListener('click', () => showDashboard());
  document.getElementById('backCatalogHub').addEventListener('click', () => {
    selectedCatalogId = null;
    showCatalogHub();
  });
  document.querySelectorAll('[data-compras-tab]').forEach((tab) => {
    tab.addEventListener('click', () => setComprasTab(tab.dataset.comprasTab));
  });
  comprasSearch.addEventListener('input', renderCompras);
  comprasStatus.addEventListener('change', renderCompras);
  opsSearch.addEventListener('input', renderOps);
  opsStatus.addEventListener('change', renderOps);
  document.getElementById('btnNewOpsDoc').addEventListener('click', () => {
    const mod = currentOpsMod();
    confirmModalTitle.textContent = (mod && mod.newLabel) || 'Nuevo';
    confirmModalText.textContent = 'En esta carcasa el alta real vendrá con el microservicio del módulo.';
    confirmModalHint.textContent = 'Por ahora explora los registros demo de la lista.';
    confirmModalOk.textContent = 'Entendido';
    confirmModalOk.classList.remove('btn-danger', 'btn-ok');
    confirmModalOk.classList.add('btn-primary');
    confirmAction = () => setConfirmModal(false);
    setConfirmModal(true);
  });
  document.getElementById('btnOpsPrimary').addEventListener('click', () => {
    const mod = currentOpsMod();
    const doc = ((mod && mod.items) || []).find((d) => d.id === selectedOpsId);
    confirmModalTitle.textContent = document.getElementById('btnOpsPrimary').textContent;
    confirmModalText.textContent = doc
      ? 'Acción demo sobre «' + doc.folio + '».'
      : 'Acción demo del módulo.';
    confirmModalHint.textContent = 'Sin efecto persistente fuera de esta sesión.';
    confirmModalOk.textContent = 'Entendido';
    confirmModalOk.classList.remove('btn-danger', 'btn-ok');
    confirmModalOk.classList.add('btn-primary');
    if (doc && doc.status === 'DRAFT' && !mod.primaryAction) {
      doc.status = 'PENDING';
      renderOps();
    }
    confirmAction = () => setConfirmModal(false);
    setConfirmModal(true);
  });
  document.getElementById('btnOpsBandeja').addEventListener('click', () => {
    const mod = currentOpsMod();
    const doc = ((mod && mod.items) || []).find((d) => d.id === selectedOpsId);
    if (doc && doc.bandejaTaskId) showBandeja(doc.bandejaTaskId);
  });
  document.getElementById('btnNewComprasDoc').addEventListener('click', () => {
    confirmModalTitle.textContent = comprasTab === 'RQ' ? 'Nueva requisición' : 'Nueva orden de compra';
    confirmModalText.textContent = 'En esta carcasa aún no se crea el documento; el alta real vendrá con el microservicio de compras.';
    confirmModalHint.textContent = 'Por ahora usa los documentos demo de la lista.';
    confirmModalOk.textContent = 'Entendido';
    confirmModalOk.classList.remove('btn-danger', 'btn-ok');
    confirmModalOk.classList.add('btn-primary');
    confirmAction = () => setConfirmModal(false);
    setConfirmModal(true);
  });
  document.getElementById('btnComprasSend').addEventListener('click', () => {
    const doc = DEMO_COMPRAS.find((d) => d.id === selectedComprasId);
    if (!doc || doc.status !== 'DRAFT') return;
    doc.status = 'PENDING';
    renderCompras();
    confirmModalTitle.textContent = 'Enviada a aprobación';
    confirmModalText.textContent = '«' + doc.folio + '» quedó en aprobación (demo de sesión).';
    confirmModalHint.textContent = 'Puedes seguirla también desde la Bandeja cuando exista la tarea vinculada.';
    confirmModalOk.textContent = 'Entendido';
    confirmModalOk.classList.remove('btn-danger', 'btn-ok');
    confirmModalOk.classList.add('btn-primary');
    confirmAction = () => setConfirmModal(false);
    setConfirmModal(true);
  });
  document.getElementById('btnComprasOpenBandeja').addEventListener('click', () => {
    const doc = DEMO_COMPRAS.find((d) => d.id === selectedComprasId);
    if (doc && doc.bandejaTaskId) showBandeja(doc.bandejaTaskId);
  });

  const flattenItems = (sections) => {
    const items = [];
    (sections || []).forEach((section) => {
      (section.children || []).forEach((child) => items.push(child));
    });
    return items;
  };

  const renderMenu = (sections) => {
    menuNav.innerHTML = '';
    (sections || []).forEach((section) => {
      const title = document.createElement('div');
      title.className = 'menu-section';
      title.textContent = section.label || section.id;
      menuNav.appendChild(title);
      (section.children || []).forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'menu-link';
        btn.textContent = item.label;
        btn.dataset.route = item.route || '';
        btn.addEventListener('click', () => navigateTo(item.label, item.route));
        menuNav.appendChild(btn);
      });
    });
  };

  const renderKpis = () => {
    kpiGrid.innerHTML = home.kpis.map((k) => `
      <button type="button" class="kpi ${k.tone || ''}" data-route="${k.route || ''}" data-label="${k.label}">
        <div class="label">${k.label}</div>
        <div class="value">${k.value}</div>
        <div class="hint">${k.hint}</div>
      </button>
    `).join('');
    kpiGrid.querySelectorAll('.kpi').forEach((el) => {
      el.addEventListener('click', () => navigateTo(el.dataset.label, el.dataset.route));
    });
  };

  const renderInbox = () => {
    const openCount = tasks.filter((t) => t.status === 'OPEN').length;
    inboxCount.textContent = String(openCount);
    const preview = home.inbox;
    if (!preview.length) {
      inboxList.innerHTML = '<li class="empty">No tienes pendientes por ahora.</li>';
      return;
    }
    inboxList.innerHTML = preview.map((item) => `
      <li>
        <button type="button" class="inbox-item linkish" data-route="/bandeja" data-task="${item.taskId || ''}" data-label="${item.title}">
          <div>
            <strong>${item.title}</strong>
            <span>${item.detail}</span>
          </div>
          <span class="tag ${item.tone}">${item.tag}</span>
        </button>
      </li>
    `).join('');
    inboxList.querySelectorAll('.inbox-item').forEach((el) => {
      el.addEventListener('click', () => navigateTo(el.dataset.label, '/bandeja', el.dataset.task));
    });
  };

  const renderAlerts = () => {
    if (!home.alerts.length) {
      alertsList.innerHTML = '<li class="empty">Sin alertas.</li>';
      return;
    }
    alertsList.innerHTML = home.alerts.map((a) => `
      <li class="alert-item">
        <div>
          <strong>${a.title}</strong>
          <span>${a.detail}</span>
        </div>
        <span class="tag ${a.tone}">!</span>
      </li>
    `).join('');
  };

  const sectionOrder = ['Inicio', 'Operación', 'Finanzas', 'Administración', 'Plataforma'];
  const sortedSections = (sections) => {
    const copy = [...(sections || [])];
    copy.sort((a, b) => {
      const ia = sectionOrder.indexOf(a.label || a.id);
      const ib = sectionOrder.indexOf(b.label || b.id);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    return copy;
  };

  const renderModuleBlocks = (sections) => {
    moduleBlocks.innerHTML = '';
    const usable = sortedSections(sections)
      .map((section) => ({
        ...section,
        children: (section.children || []).filter((c) => c.id !== 'dashboard')
      }))
      .filter((section) => section.children.length);

    if (!usable.length) {
      moduleBlocks.innerHTML = '<p class="empty">No hay módulos disponibles para tu perfil.</p>';
      return;
    }

    usable.forEach((section) => {
      const block = document.createElement('div');
      block.className = 'module-block';
      const title = document.createElement('div');
      title.className = 'module-block-title';
      title.innerHTML = `<span>${section.label || section.id}</span><span class="sec-count">${section.children.length}</span>`;
      block.appendChild(title);
      const tiles = document.createElement('div');
      tiles.className = 'tiles';
      section.children.forEach((item) => {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'tile';
        tile.dataset.search = [item.label, item.route, item.module, section.label].filter(Boolean).join(' ').toLowerCase();
        tile.innerHTML = `<div class="tile-code">${(item.module || '').replace('erp.', '').replace('core.', '') || 'app'}</div>
          <div class="tile-name">${item.label}</div>`;
        tile.addEventListener('click', () => navigateTo(item.label, item.route));
        tiles.appendChild(tile);
      });
      block.appendChild(tiles);
      moduleBlocks.appendChild(block);
    });
  };

  goSearch.addEventListener('input', () => {
    const q = (goSearch.value || '').trim().toLowerCase();
    moduleBlocks.querySelectorAll('.module-block').forEach((block) => {
      let visible = 0;
      block.querySelectorAll('.tile').forEach((tile) => {
        const match = !q || (tile.dataset.search || '').includes(q);
        tile.classList.toggle('is-dim', !match);
        if (match) visible += 1;
      });
      block.hidden = visible === 0;
    });
  });

  const filteredTasks = () => {
    const type = filterType.value;
    const q = (filterSearch.value || '').trim().toLowerCase();
    return tasks.filter((t) => {
      if (bandejaTab === 'OPEN' && t.status !== 'OPEN') return false;
      if (bandejaTab === 'APPROVED' && !(t.status === 'DONE' && t.decision === 'APPROVED')) return false;
      if (bandejaTab === 'REJECTED' && !(t.status === 'DONE' && t.decision === 'REJECTED')) return false;
      if (type && t.type !== type) return false;
      if (q) {
        const hay = [t.folio, t.title, t.requester, t.process, t.summary].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const renderDetail = (task) => {
    if (!task) {
      bandejaDetailEmpty.hidden = false;
      bandejaDetailBody.hidden = true;
      return;
    }
    bandejaDetailEmpty.hidden = true;
    bandejaDetailBody.hidden = false;
    document.getElementById('detailType').textContent = task.type;
    const pr = document.getElementById('detailPriority');
    pr.textContent = task.priority;
    pr.className = 'tag ' + task.tone;
    document.getElementById('detailFolio').textContent = task.title;
    document.getElementById('detailSummary').textContent = task.summary;
    document.getElementById('detailRequester').textContent = task.requester;
    document.getElementById('detailOrg').textContent = task.org;
    document.getElementById('detailAmount').textContent = task.amount;
    document.getElementById('detailStep').textContent = task.step;
    document.getElementById('detailAge').textContent = task.age;
    document.getElementById('detailProcess').textContent = task.process;
    decisionComment.value = '';
    decisionMsg.hidden = true;
    const canDecide = task.status === 'OPEN';
    openDecisionBlock.hidden = !canDecide;
    decisionComment.disabled = !canDecide;
    detailActions.hidden = false;
    btnApprove.hidden = !canDecide;
    btnReject.hidden = !canDecide;
    btnViewDoc.hidden = !canDecide;
    btnDetalle.hidden = false;
    if (!canDecide) {
      decisionMsg.hidden = false;
      decisionMsg.textContent = 'Estado: ' + decisionLabel(task) +
        (task.comment ? ' · ' + task.comment : '') +
        ' · usa Detalle para ver el expediente.';
    }
  };

  const renderBandeja = () => {
    const list = filteredTasks();
    bandejaListTitle.textContent = bandejaTab === 'OPEN'
      ? 'Pendientes'
      : bandejaTab === 'APPROVED'
        ? 'Aprobadas'
        : 'Rechazadas';
    bandejaCount.textContent = String(list.length);
    if (!list.length) {
      bandejaList.innerHTML = '<p class="empty">No hay tareas con estos filtros.</p>';
      renderDetail(null);
      return;
    }
    if (!selectedTaskId || !list.some((t) => t.id === selectedTaskId)) {
      selectedTaskId = list[0].id;
    }
    bandejaList.innerHTML = list.map((t) => `
      <button type="button" class="task-card ${t.id === selectedTaskId ? 'is-selected' : ''} ${t.status !== 'OPEN' ? 'is-done' : ''}" data-id="${t.id}">
        <div class="task-card-top">
          <span class="pill soft">${t.type}</span>
          <span class="tag ${t.tone}">${t.priority}</span>
        </div>
        <h3>${t.title}</h3>
        <p>${t.summary}</p>
        <div class="task-meta">
          <span>Solicita: <strong>${t.requester}</strong></span>
          <span>Monto: <strong>${t.amount}</strong></span>
          <span>Paso: <strong>${t.step}</strong></span>
          <span>Antigüedad: <strong>${t.age}</strong></span>
        </div>
      </button>
    `).join('');
    bandejaList.querySelectorAll('.task-card').forEach((el) => {
      el.addEventListener('click', () => {
        selectedTaskId = el.dataset.id;
        renderBandeja();
      });
    });
    renderDetail(tasks.find((t) => t.id === selectedTaskId) || null);
  };

  document.querySelectorAll('.tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      bandejaTab = tab.dataset.tab;
      selectedTaskId = null;
      renderBandeja();
    });
  });
  filterType.addEventListener('change', () => { selectedTaskId = null; renderBandeja(); });
  filterSearch.addEventListener('input', () => renderBandeja());

  const decide = (decision) => {
    const task = tasks.find((t) => t.id === selectedTaskId);
    if (!task || task.status !== 'OPEN') return;
    const comment = (decisionComment.value || '').trim();
    if (decision === 'REJECTED' && comment.length < 5) {
      decisionMsg.hidden = false;
      decisionMsg.textContent = 'Al rechazar, el comentario es obligatorio (mín. 5 caracteres).';
      decisionComment.focus();
      return;
    }
    task.status = 'DONE';
    task.decision = decision;
    task.comment = comment;
    task.step = decision === 'APPROVED' ? 'Aprobado' : 'Rechazado';
    task.age = '—';
    saveTasks();
    renderInbox();
    renderBandeja();
    decisionMsg.hidden = false;
    decisionMsg.textContent = decision === 'APPROVED'
      ? 'Tarea aprobada (demo local).'
      : 'Tarea rechazada (demo local).';
  };

  btnApprove.addEventListener('click', () => decide('APPROVED'));
  btnReject.addEventListener('click', () => decide('REJECTED'));
  btnViewDoc.addEventListener('click', () => {
    const task = tasks.find((t) => t.id === selectedTaskId);
    if (!task) return;
    decisionMsg.hidden = false;
    decisionMsg.textContent = 'Vista de documento stub · ' + task.folio + ' (' + task.process + '). Se conectará al módulo en una fase posterior.';
  });
  btnDetalle.addEventListener('click', () => {
    openTxModal(tasks.find((t) => t.id === selectedTaskId));
  });
  document.getElementById('txModalClose').addEventListener('click', () => setTxModal(false));
  document.getElementById('txModalOk').addEventListener('click', () => setTxModal(false));
  txModalScrim.addEventListener('click', () => setTxModal(false));

  const currentCatalogDef = () => CATALOG_DEFS.find((c) => c.id === selectedCatalogId) || null;

  const showCatalogHub = () => {
    catalogHub.hidden = false;
    catalogDetail.hidden = true;
    const renderCards = (group, target) => {
      const defs = CATALOG_DEFS.filter((c) => c.group === group);
      target.innerHTML = defs.map((c) => {
        const count = (catalogItems[c.id] || []).length;
        const active = (catalogItems[c.id] || []).filter((i) => i.active).length;
        return `
          <button type="button" class="cat-card" data-id="${c.id}">
            <div class="cat-code">${c.id}</div>
            <h3>${c.name}</h3>
            <p>${c.desc}</p>
            <div class="cat-meta">
              <span class="count-badge">${count}</span>
              <span class="pill soft">${active} activos</span>
              <span class="pill soft">${c.editable ? 'Editable' : 'SAT'}</span>
            </div>
          </button>`;
      }).join('');
      target.querySelectorAll('.cat-card').forEach((el) => {
        el.addEventListener('click', () => {
          selectedCatalogId = el.dataset.id;
          showCatalogDetail();
        });
      });
    };
    renderCards('OPS', catOpsGrid);
    renderCards('SAT', catSatGrid);
  };

  const filteredCatalogItems = () => {
    const items = catalogItems[selectedCatalogId] || [];
    const q = (catItemSearch.value || '').trim().toLowerCase();
    const af = catActiveFilter.value;
    return items.filter((it) => {
      if (af === '1' && !it.active) return false;
      if (af === '0' && it.active) return false;
      if (q) {
        const hay = (it.code + ' ' + it.name).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const renderCatalogItems = () => {
    const def = currentCatalogDef();
    if (!def) return;
    const list = filteredCatalogItems();
    document.getElementById('catItemCount').textContent = String(list.length);
    if (!list.length) {
      catItemBody.innerHTML = '<tr><td colspan="4" class="empty">No hay ítems con estos filtros.</td></tr>';
      return;
    }
    catItemBody.innerHTML = list.map((it) => `
      <tr>
        <td><strong>${it.code}</strong></td>
        <td>${it.name}</td>
        <td><span class="tag ${it.active ? 'ok' : 'med'}">${it.active ? 'Activo' : 'Inactivo'}</span></td>
        <td>
          <div class="row-actions">
            ${def.editable ? `<button type="button" class="link-btn" data-act="edit" data-code="${it.code}">Editar</button>
            <button type="button" class="link-btn ${it.active ? 'danger' : ''}" data-act="toggle" data-code="${it.code}">${it.active ? 'Desactivar' : 'Activar'}</button>` : '<span class="muted">Solo lectura</span>'}
          </div>
        </td>
      </tr>
    `).join('');
    catItemBody.querySelectorAll('[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.code;
        const item = (catalogItems[selectedCatalogId] || []).find((i) => i.code === code);
        if (!item) return;
        if (btn.dataset.act === 'edit') openCatModal(item);
        if (btn.dataset.act === 'toggle') {
          item.active = !item.active;
          saveCatalogItems();
          renderCatalogItems();
        }
      });
    });
  };

  const showCatalogDetail = () => {
    const def = currentCatalogDef();
    if (!def) {
      showCatalogHub();
      return;
    }
    catalogHub.hidden = true;
    catalogDetail.hidden = false;
    document.getElementById('catDetailTitle').textContent = def.name;
    document.getElementById('catDetailSub').textContent = def.desc + ' · ' + def.id;
    document.getElementById('catDetailNote').textContent = def.editable
      ? 'Carcasa demo · cambios locales en esta sesión.'
      : 'Catálogo SAT · seed de consulta (no editable en MVP).';
    btnNewCatItem.hidden = !def.editable;
    catItemSearch.value = '';
    catActiveFilter.value = '';
    renderCatalogItems();
  };

  const setCatModal = (open) => {
    catModal.hidden = !open;
    catModalScrim.hidden = !open;
    requestAnimationFrame(() => {
      catModal.classList.toggle('is-open', open);
      catModalScrim.classList.toggle('is-open', open);
    });
    if (!open) {
      catModal.classList.remove('is-open');
      catModalScrim.classList.remove('is-open');
    }
  };

  const openCatModal = (item) => {
    const def = currentCatalogDef();
    if (!def || !def.editable) return;
    editingCatCode = item ? item.code : null;
    document.getElementById('catModalTitle').textContent = item ? 'Editar ítem' : 'Nuevo ítem';
    catFormCode.value = item ? item.code : '';
    catFormCode.disabled = !!item;
    catFormName.value = item ? item.name : '';
    catFormActive.checked = item ? !!item.active : true;
    catFormMsg.hidden = true;
    setCatModal(true);
    (item ? catFormName : catFormCode).focus();
  };

  const saveCatItem = () => {
    const def = currentCatalogDef();
    if (!def || !def.editable) return;
    const code = (catFormCode.value || '').trim().toUpperCase();
    const name = (catFormName.value || '').trim();
    if (!code || code.length < 1) {
      catFormMsg.hidden = false;
      catFormMsg.textContent = 'El código es obligatorio.';
      catFormCode.focus();
      return;
    }
    if (!name || name.length < 2) {
      catFormMsg.hidden = false;
      catFormMsg.textContent = 'El nombre debe tener al menos 2 caracteres.';
      catFormName.focus();
      return;
    }
    if (!catalogItems[selectedCatalogId]) catalogItems[selectedCatalogId] = [];
    const list = catalogItems[selectedCatalogId];
    if (!editingCatCode && list.some((i) => i.code === code)) {
      catFormMsg.hidden = false;
      catFormMsg.textContent = 'Ya existe un ítem con ese código.';
      return;
    }
    if (editingCatCode) {
      const row = list.find((i) => i.code === editingCatCode);
      if (row) {
        row.name = name;
        row.active = catFormActive.checked;
      }
    } else {
      list.push({ code, name, active: catFormActive.checked });
    }
    saveCatalogItems();
    setCatModal(false);
    renderCatalogItems();
  };

  btnNewCatItem.addEventListener('click', () => openCatModal(null));
  catItemSearch.addEventListener('input', renderCatalogItems);
  catActiveFilter.addEventListener('change', renderCatalogItems);
  document.getElementById('catModalClose').addEventListener('click', () => setCatModal(false));
  document.getElementById('catModalCancel').addEventListener('click', () => setCatModal(false));
  document.getElementById('catModalSave').addEventListener('click', saveCatItem);
  catModalScrim.addEventListener('click', () => setCatModal(false));

  const roleName = (code) => (DEMO_IAM_ROLES.find((r) => r.code === code) || {}).name || code;
  const moduleMeta = (code) => IAM_MODULES.find((m) => m.code === code) || { code, name: code, area: 'Otros' };
  const selectedUserModules = () => [...userFormModules.querySelectorAll('input:checked')].map((el) => el.value);
  const legalEntityName = (id) => (DEMO_LEGAL_ENTITIES.find((x) => x.id === id) || {}).name || '—';
  const orgUnitName = (id) => (DEMO_ORG_UNITS.find((x) => x.id === id) || {}).name || '—';
  const formatLastAccess = (iso) => {
    if (!iso) return 'Nunca';
    try {
      return new Date(iso).toLocaleString('es-MX', {
        dateStyle: 'medium', timeStyle: 'short'
      });
    } catch {
      return '—';
    }
  };
  const makeTempPassword = () => {
    const chunk = Math.random().toString(36).slice(2, 8);
    return 'Tmp#' + chunk.slice(0, 3) + chunk.slice(3).toUpperCase();
  };
  const fillOrgUnitOptions = (legalEntityId, selectedId) => {
    const units = DEMO_ORG_UNITS.filter((ou) => ou.legalEntityId === legalEntityId);
    userFormOrgUnit.innerHTML = units.map((ou) =>
      `<option value="${ou.id}">${ou.name}</option>`
    ).join('') || '<option value="">Sin unidades</option>';
    if (selectedId && units.some((u) => u.id === selectedId)) {
      userFormOrgUnit.value = selectedId;
    }
  };

  const fillRoleFilter = () => {
    const current = iamUserRoleFilter.value;
    iamUserRoleFilter.innerHTML =
      '<option value="">Todos los roles</option>' +
      DEMO_IAM_ROLES.map((r) => `<option value="${r.code}">${r.name}</option>`).join('');
    iamUserRoleFilter.value = current || '';
  };

  const setIamTab = (tab) => {
    iamTab = tab;
    document.querySelectorAll('[data-iam-tab]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.iamTab === tab);
    });
    iamUsersPanel.hidden = tab !== 'USERS';
    iamRolesPanel.hidden = tab !== 'ROLES';
    iamModulesPanel.hidden = tab !== 'MODULES';
    iamUserFilters.hidden = tab !== 'USERS';
    if (tab !== 'USERS') {
      setBitacoraPanel(false);
      closeIamRowMenu();
    } else {
      closeIamRowMenu();
    }
    renderIam();
  };

  const filteredIamUsers = () => {
    const q = (iamUserSearch.value || '').trim().toLowerCase();
    const st = iamUserStatus.value;
    const role = iamUserRoleFilter.value;
    return iamState.users.filter((u) => {
      if (st && u.status !== st) return false;
      if (role && u.role !== role) return false;
      if (q) {
        const hay = [u.username, u.displayName, u.email, roleName(u.role)].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  };

  const closeIamRowMenu = () => {
    iamRowMenu.hidden = true;
    iamRowMenu.classList.remove('is-open');
    iamRowMenu.innerHTML = '';
    iamMenuUsername = null;
    document.querySelectorAll('.row-menu-btn[aria-expanded="true"]').forEach((b) => {
      b.setAttribute('aria-expanded', 'false');
    });
  };

  const runIamUserAction = (act, username) => {
    const row = iamState.users.find((x) => x.username === username);
    if (!row) return;
    closeIamRowMenu();
    if (act === 'edit') openUserModal(row);
    if (act === 'toggle') openUserToggleConfirm(row);
    if (act === 'reset') openPasswordResetConfirm(row);
    if (act === 'bitacora') openBitacora(row);
  };

  const openIamRowMenu = (btn, user) => {
    const alreadyOpen = iamMenuUsername === user.username && iamRowMenu.classList.contains('is-open');
    closeIamRowMenu();
    if (alreadyOpen) return;
    const lockLabel = user.status === 'ACTIVE' ? 'Bloquear' : 'Activar';
    const lockIcon = user.status === 'ACTIVE' ? ICON_LOCK : ICON_UNLOCK;
    iamMenuUsername = user.username;
    iamRowMenu.innerHTML = `
      <button type="button" role="menuitem" data-iam-act="edit" data-user="${user.username}">
        ${ICON_EDIT}<span>Editar</span>
      </button>
      <button type="button" role="menuitem" data-iam-act="bitacora" data-user="${user.username}">
        ${ICON_LOG}<span>Bitácora</span>
      </button>
      <button type="button" role="menuitem" data-iam-act="reset" data-user="${user.username}">
        ${ICON_SEND}<span>Restablecer contraseña</span>
      </button>
      <div class="row-menu-sep" role="separator"></div>
      <button type="button" role="menuitem" class="danger" data-iam-act="toggle" data-user="${user.username}">
        ${lockIcon}<span>${lockLabel}</span>
      </button>
    `;
    iamRowMenu.hidden = false;
    iamRowMenu.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    const rect = btn.getBoundingClientRect();
    const menuW = 230;
    const left = Math.min(window.innerWidth - menuW - 8, Math.max(8, rect.right - menuW));
    iamRowMenu.style.left = left + 'px';
    iamRowMenu.style.top = (rect.bottom + 6) + 'px';
    // Si no cabe abajo, abre hacia arriba
    requestAnimationFrame(() => {
      const h = iamRowMenu.offsetHeight || 180;
      if (rect.bottom + 6 + h > window.innerHeight - 8) {
        iamRowMenu.style.top = Math.max(8, rect.top - h - 6) + 'px';
      }
    });
    iamRowMenu.querySelectorAll('[data-iam-act]').forEach((item) => {
      item.addEventListener('click', () => runIamUserAction(item.dataset.iamAct, item.dataset.user));
    });
  };

  const renderIamUsers = () => {
    fillRoleFilter();
    closeIamRowMenu();
    const list = filteredIamUsers();
    document.getElementById('iamUserCount').textContent = String(list.length);
    if (!list.length) {
      iamUserBody.innerHTML = '<tr><td colspan="7" class="empty">No hay usuarios con estos filtros.</td></tr>';
      return;
    }
    iamUserBody.innerHTML = list.map((u) => `
      <tr>
        <td><strong>${u.username}</strong></td>
        <td>${u.displayName}<div class="muted">${u.email || ''}</div></td>
        <td><span class="pill soft">${roleName(u.role)}</span></td>
        <td>
          <div>${legalEntityName(u.legalEntityId)}</div>
          <div class="muted">${orgUnitName(u.orgUnitId)}</div>
        </td>
        <td>
          <div>${formatLastAccess(u.lastAccessAt)}</div>
          ${u.mustChangePassword ? '<div class="muted">Cambio de contraseña pendiente</div>' : ''}
        </td>
        <td><span class="tag ${u.status === 'ACTIVE' ? 'ok' : 'high'}">${u.status === 'ACTIVE' ? 'Activo' : 'Bloqueado'}</span></td>
        <td>
          <div class="row-actions">
            <button type="button" class="row-menu-btn" data-iam-menu="${u.username}"
              aria-label="Acciones de ${u.displayName}" aria-haspopup="menu" aria-expanded="false"
              title="Acciones">
              ${ICON_KEBAB}
            </button>
          </div>
        </td>
      </tr>
    `).join('');
    iamUserBody.querySelectorAll('[data-iam-menu]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const row = iamState.users.find((x) => x.username === btn.dataset.iamMenu);
        if (row) openIamRowMenu(btn, row);
      });
    });
  };

  const appendBitacoraEvent = (username, event) => {
    if (!DEMO_USER_BITACORA[username]) DEMO_USER_BITACORA[username] = [];
    DEMO_USER_BITACORA[username].unshift(event);
  };

  const openPasswordResetConfirm = (row) => {
    if (!row) return;
    const temp = makeTempPassword();
    confirmModalTitle.textContent = '¿Restablecer contraseña?';
    confirmModalText.textContent =
      '¿Estás seguro de que quieres restablecer la contraseña de «' + row.displayName + '» (' + row.username + ')?';
    confirmModalHint.textContent = 'Se generará una clave temporal y deberá cambiarla al entrar.';
    confirmModalOk.textContent = 'Restablecer';
    confirmModalOk.classList.remove('btn-primary', 'btn-danger', 'btn-ok');
    confirmModalOk.classList.add('btn-primary');
    confirmAction = () => {
      row.tempPassword = temp;
      row.mustChangePassword = true;
      appendBitacoraEvent(row.username, {
        title: 'Restablecimiento de contraseña',
        detail: 'Se generó clave temporal · cambio pendiente al entrar.',
        actor: user.username || 'admin.acme',
        at: new Date().toISOString()
      });
      saveIamState();
      setConfirmModal(false);
      renderIamUsers();
      confirmModalTitle.textContent = 'Contraseña restablecida';
      confirmModalText.textContent = 'Clave temporal para «' + row.username + '»: ' + temp;
      confirmModalHint.textContent = 'Entrégala por un canal seguro. El usuario deberá cambiarla al entrar.';
      confirmModalOk.textContent = 'Entendido';
      confirmAction = () => setConfirmModal(false);
      setConfirmModal(true);
      if (bitacoraUsername === row.username) openBitacora(row);
    };
    setConfirmModal(true);
  };

  const setBitacoraPanel = (open) => {
    bitacoraPanel.hidden = !open;
    bitacoraScrim.hidden = !open;
    bitacoraPanel.setAttribute('aria-hidden', String(!open));
    requestAnimationFrame(() => {
      bitacoraPanel.classList.toggle('is-open', open);
      bitacoraScrim.classList.toggle('is-open', open);
    });
    if (!open) {
      bitacoraPanel.classList.remove('is-open');
      bitacoraScrim.classList.remove('is-open');
      bitacoraUsername = null;
    }
  };

  const openBitacora = (row) => {
    if (!row) return;
    bitacoraUsername = row.username;
    const initials = (row.displayName || row.username).split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
    document.getElementById('bitacoraAvatar').textContent = initials || 'U';
    document.getElementById('bitacoraName').textContent = row.displayName;
    document.getElementById('bitacoraMeta').textContent = row.username + ' · ' + (row.email || 'sin correo');
    document.getElementById('bitacoraStatus').textContent = row.status === 'ACTIVE' ? 'Cuenta activa' : 'Cuenta bloqueada';
    document.getElementById('bitacoraStatus').className = 'tag ' + (row.status === 'ACTIVE' ? 'ok' : 'high');
    document.getElementById('bitacoraRole').textContent = roleName(row.role);
    const events = DEMO_USER_BITACORA[row.username] || [];
    document.getElementById('bitacoraCount').textContent = String(events.length);
    if (!events.length) {
      bitacoraTimeline.innerHTML = '<li><h4>Sin movimientos</h4><p>Aún no hay eventos registrados para este usuario.</p></li>';
    } else {
      bitacoraTimeline.innerHTML = events.map((ev) => `
        <li>
          <h4>${ev.title}</h4>
          <p>${ev.detail}</p>
          <div class="bit-meta">${ev.actor} · ${formatLastAccess(ev.at)}</div>
        </li>
      `).join('');
    }
    setBitacoraPanel(true);
  };

  const setConfirmModal = (open) => {
    confirmModal.hidden = !open;
    confirmModalScrim.hidden = !open;
    requestAnimationFrame(() => {
      confirmModal.classList.toggle('is-open', open);
      confirmModalScrim.classList.toggle('is-open', open);
    });
    if (!open) {
      confirmModal.classList.remove('is-open');
      confirmModalScrim.classList.remove('is-open');
      confirmAction = null;
      confirmModalOk.classList.remove('btn-danger', 'btn-ok');
      confirmModalOk.classList.add('btn-primary');
    }
  };

  const openUserToggleConfirm = (row) => {
    const willLock = row.status === 'ACTIVE';
    const actionLabel = willLock ? 'Bloquear' : 'Activar';
    confirmModalTitle.textContent = '¿' + actionLabel + ' usuario?';
    confirmModalText.textContent = willLock
      ? '¿Estás seguro de que quieres bloquear a «' + row.displayName + '» (' + row.username + ')?'
      : '¿Estás seguro de que quieres activar a «' + row.displayName + '» (' + row.username + ')?';
    confirmModalHint.textContent = willLock
      ? 'Al bloquearlo no podrá iniciar sesión hasta que lo actives de nuevo.'
      : 'Al activarlo podrá volver a iniciar sesión con su usuario.';
    confirmModalOk.textContent = actionLabel;
    confirmModalOk.classList.remove('btn-primary', 'btn-danger', 'btn-ok');
    confirmModalOk.classList.add(willLock ? 'btn-danger' : 'btn-ok');
    confirmAction = () => {
      row.status = willLock ? 'LOCKED' : 'ACTIVE';
      appendBitacoraEvent(row.username, {
        title: willLock ? 'Bloqueo de cuenta' : 'Activación de cuenta',
        detail: willLock
          ? 'Cuenta bloqueada por administrador.'
          : 'Cuenta activada por administrador.',
        actor: user.username || 'admin.acme',
        at: new Date().toISOString()
      });
      saveIamState();
      setConfirmModal(false);
      renderIamUsers();
      if (bitacoraUsername === row.username) openBitacora(row);
    };
    setConfirmModal(true);
  };

  const buildMenuTreeHtml = (codes) => {
    const selected = new Set(codes || []);
    if (!selected.size) {
      return '<p class="empty">Sin módulos asignados.</p>';
    }
    const areas = [];
    IAM_MODULES.forEach((m) => {
      if (selected.has(m.code) && !areas.includes(m.area)) areas.push(m.area);
    });
    return areas.map((area) => {
      const items = IAM_MODULES.filter((m) => m.area === area && selected.has(m.code));
      return `
        <div class="iam-preview-section">${area}</div>
        ${items.map((m) => `<div class="iam-preview-item">${m.name}</div>`).join('')}
      `;
    }).join('');
  };

  const renderIamRoleDetail = (code) => {
    const detail = document.getElementById('iamRoleDetail');
    const role = DEMO_IAM_ROLES.find((r) => r.code === code);
    if (!role) {
      detail.innerHTML = '<p class="empty">Selecciona un rol para ver su detalle.</p>';
      return;
    }
    const mods = iamState.roleModules[role.code] || [];
    const usersWithRole = iamState.users.filter((u) => u.role === role.code).length;
    detail.innerHTML = `
      <div class="detail-top">
        <span class="pill soft">${role.code}</span>
        <span class="count-badge">${mods.length} módulos</span>
        <span class="pill soft">${usersWithRole} usuario${usersWithRole === 1 ? '' : 's'}</span>
      </div>
      <h3>${role.name}</h3>
      <p class="role-desc">${role.desc}</p>
      <div class="role-section-title">Permisos del rol</div>
      <div class="iam-chips">
        ${role.permissions.map((p) => `<span class="pill soft">${p}</span>`).join('')}
      </div>
      <div class="role-section-title">Menú que ve este rol</div>
      <nav class="iam-preview-nav">${buildMenuTreeHtml(mods)}</nav>
      <p class="foot-note" style="margin-top:12px">Los módulos se ajustan en la pestaña «Módulos».</p>
    `;
  };

  const renderIamRoles = () => {
    document.getElementById('iamRoleCount').textContent = String(DEMO_IAM_ROLES.length);
    if (!selectedRoleCode || !DEMO_IAM_ROLES.some((r) => r.code === selectedRoleCode)) {
      selectedRoleCode = DEMO_IAM_ROLES[0] ? DEMO_IAM_ROLES[0].code : null;
    }
    const list = document.getElementById('iamRolesList');
    list.innerHTML = DEMO_IAM_ROLES.map((r) => {
      const mods = iamState.roleModules[r.code] || [];
      const active = r.code === selectedRoleCode;
      return `
        <button type="button" class="iam-role-row ${active ? 'is-active' : ''}"
          role="option" aria-selected="${active}" data-role-code="${r.code}">
          <span>
            <strong>${r.name}</strong>
            <span class="role-meta">${r.code} · ${r.desc}</span>
          </span>
          <span class="role-count">${mods.length}</span>
        </button>
      `;
    }).join('');
    list.querySelectorAll('[data-role-code]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedRoleCode = btn.dataset.roleCode;
        renderIamRoles();
      });
    });
    renderIamRoleDetail(selectedRoleCode);
  };

  const renderRoleCounters = () => {
    const box = document.getElementById('iamRoleCounters');
    box.innerHTML = DEMO_IAM_ROLES.map((r) => {
      const n = (iamState.roleModules[r.code] || []).length;
      return `<span class="pill soft">${r.name}: ${n}</span>`;
    }).join('');
  };

  const renderIamMatrix = () => {
    const roles = DEMO_IAM_ROLES;
    const head = document.getElementById('iamMatrixHead');
    const body = document.getElementById('iamMatrixBody');
    renderRoleCounters();
    head.innerHTML = `<tr><th>Módulo</th>${roles.map((r) => `<th>${r.name}</th>`).join('')}</tr>`;
    const areas = [];
    IAM_MODULES.forEach((m) => { if (!areas.includes(m.area)) areas.push(m.area); });
    body.innerHTML = areas.map((area) => {
      const rows = IAM_MODULES.filter((m) => m.area === area).map((mod) => `
        <tr>
          <td><strong>${mod.name}</strong></td>
          ${roles.map((r) => {
            const on = (iamState.roleModules[r.code] || []).includes(mod.code);
            return `<td><input type="checkbox" data-role="${r.code}" data-mod="${mod.code}" aria-label="${mod.name} para ${r.name}" ${on ? 'checked' : ''}/></td>`;
          }).join('')}
        </tr>
      `).join('');
      return `<tr class="iam-area-row"><td colspan="${roles.length + 1}">${area}</td></tr>${rows}`;
    }).join('');
    body.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.addEventListener('change', () => {
        const role = box.dataset.role;
        const mod = box.dataset.mod;
        if (!iamState.roleModules[role]) iamState.roleModules[role] = [];
        const arr = iamState.roleModules[role];
        if (box.checked && !arr.includes(mod)) arr.push(mod);
        if (!box.checked) iamState.roleModules[role] = arr.filter((x) => x !== mod);
        iamState.users.forEach((u) => {
          if (u.role === role) u.modules = [...iamState.roleModules[role]];
        });
        saveIamState();
        renderRoleCounters();
        document.getElementById('iamMatrixNote').textContent =
          'Matriz actualizada · usuarios del rol «' + roleName(role) + '» sincronizados en esta sesión.';
      });
    });
  };

  const renderIam = () => {
    if (iamTab === 'USERS') renderIamUsers();
    if (iamTab === 'ROLES') renderIamRoles();
    if (iamTab === 'MODULES') renderIamMatrix();
  };

  const renderUserMenuPreview = () => {
    const codes = selectedUserModules();
    if (!codes.length) {
      userMenuPreviewHint.textContent = 'Marca al menos un módulo para ver la vista previa.';
      userMenuPreview.innerHTML = '<p class="empty">Sin opciones de menú.</p>';
      return;
    }
    userMenuPreviewHint.textContent = 'Así se vería el menú hamburguesa para este usuario.';
    const areas = [];
    codes.forEach((c) => {
      const area = moduleMeta(c).area;
      if (!areas.includes(area)) areas.push(area);
    });
    userMenuPreview.innerHTML = areas.map((area) => {
      const items = codes.filter((c) => moduleMeta(c).area === area);
      return `<div class="iam-preview-section">${area}</div>` +
        items.map((c) => `<div class="iam-preview-item">${moduleLabel(c)}</div>`).join('');
    }).join('');
  };

  const setUserModal = (open) => {
    userModal.hidden = !open;
    userModalScrim.hidden = !open;
    requestAnimationFrame(() => {
      userModal.classList.toggle('is-open', open);
      userModalScrim.classList.toggle('is-open', open);
    });
    if (!open) {
      userModal.classList.remove('is-open');
      userModalScrim.classList.remove('is-open');
    }
  };

  const fillUserFormModules = (selected) => {
    const set = new Set(selected || []);
    const areas = [];
    IAM_MODULES.forEach((m) => { if (!areas.includes(m.area)) areas.push(m.area); });
    userFormModules.innerHTML = areas.map((area) => {
      const mods = IAM_MODULES.filter((m) => m.area === area);
      return `<div class="iam-preview-section" style="grid-column:1/-1">${area}</div>` +
        mods.map((m) => `
          <label>
            <input type="checkbox" value="${m.code}" ${set.has(m.code) ? 'checked' : ''}/>
            <span><strong>${m.name}</strong><span>${m.area}</span></span>
          </label>
        `).join('');
    }).join('');
    userFormModules.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.addEventListener('change', renderUserMenuPreview);
    });
    renderUserMenuPreview();
  };

  const openUserModal = (row) => {
    editingUsername = row ? row.username : null;
    document.getElementById('userModalTitle').textContent = row ? 'Editar usuario' : 'Nuevo usuario';
    userFormRole.innerHTML = DEMO_IAM_ROLES.map((r) =>
      `<option value="${r.code}">${r.name}</option>`
    ).join('');
    userFormLegalEntity.innerHTML = DEMO_LEGAL_ENTITIES.map((le) =>
      `<option value="${le.id}">${le.name}</option>`
    ).join('');
    userFormUsername.value = row ? row.username : '';
    userFormUsername.disabled = !!row;
    userFormName.value = row ? row.displayName : '';
    userFormEmail.value = row ? (row.email || '') : '';
    userFormRole.value = row ? row.role : 'BUY';
    const leId = row ? row.legalEntityId : DEMO_LEGAL_ENTITIES[0].id;
    userFormLegalEntity.value = leId;
    fillOrgUnitOptions(leId, row ? row.orgUnitId : undefined);
    userFormActive.checked = row ? row.status === 'ACTIVE' : true;
    userFormMustChange.checked = row ? !!row.mustChangePassword : true;
    userLastAccessNote.textContent = row
      ? 'Último acceso: ' + formatLastAccess(row.lastAccessAt)
      : 'Usuario nuevo · aún no ha iniciado sesión.';
    fillUserFormModules(row ? row.modules : (iamState.roleModules.BUY || []));
    userFormMsg.hidden = true;
    setUserModal(true);
  };

  userFormRole.addEventListener('change', () => {
    renderUserMenuPreview();
  });

  userFormLegalEntity.addEventListener('change', () => {
    fillOrgUnitOptions(userFormLegalEntity.value);
  });

  btnApplyRoleModules.addEventListener('click', () => {
    fillUserFormModules(iamState.roleModules[userFormRole.value] || []);
    userFormMsg.hidden = false;
    userFormMsg.textContent = 'Se aplicaron los módulos del rol «' + roleName(userFormRole.value) + '». Puedes ajustar a mano.';
  });

  document.getElementById('bitacoraClose').addEventListener('click', () => setBitacoraPanel(false));
  bitacoraScrim.addEventListener('click', () => setBitacoraPanel(false));
  bitacoraResetBtn.addEventListener('click', () => {
    const row = iamState.users.find((u) => u.username === bitacoraUsername);
    if (row) openPasswordResetConfirm(row);
  });

  const saveUserForm = () => {
    const username = (userFormUsername.value || '').trim().toLowerCase();
    const displayName = (userFormName.value || '').trim();
    const email = (userFormEmail.value || '').trim();
    const role = userFormRole.value;
    const legalEntityId = userFormLegalEntity.value;
    const orgUnitId = userFormOrgUnit.value;
    const modules = [...userFormModules.querySelectorAll('input:checked')].map((el) => el.value);
    if (!username || username.length < 3) {
      userFormMsg.hidden = false;
      userFormMsg.textContent = 'El usuario debe tener al menos 3 caracteres.';
      return;
    }
    if (!displayName || displayName.length < 2) {
      userFormMsg.hidden = false;
      userFormMsg.textContent = 'El nombre es obligatorio.';
      return;
    }
    if (!legalEntityId || !orgUnitId) {
      userFormMsg.hidden = false;
      userFormMsg.textContent = 'Selecciona empresa y unidad organizacional.';
      return;
    }
    if (!editingUsername && iamState.users.some((u) => u.username === username)) {
      userFormMsg.hidden = false;
      userFormMsg.textContent = 'Ya existe ese usuario.';
      return;
    }
    let createdTemp = null;
    if (editingUsername) {
      const row = iamState.users.find((u) => u.username === editingUsername);
      if (row) {
        const prevRole = row.role;
        row.displayName = displayName;
        row.email = email;
        row.role = role;
        row.legalEntityId = legalEntityId;
        row.orgUnitId = orgUnitId;
        row.status = userFormActive.checked ? 'ACTIVE' : 'LOCKED';
        row.mustChangePassword = userFormMustChange.checked;
        if (!userFormMustChange.checked) row.tempPassword = null;
        row.modules = modules;
        appendBitacoraEvent(row.username, {
          title: prevRole !== role ? 'Actualización de roles' : 'Actualización de cuenta',
          detail: prevRole !== role
            ? 'Cambió rol a «' + roleName(role) + '».'
            : 'Se actualizaron datos, alcance o módulos.',
          actor: user.username || 'admin.acme',
          at: new Date().toISOString()
        });
      }
    } else {
      const temp = userFormMustChange.checked ? makeTempPassword() : null;
      createdTemp = temp;
      iamState.users.push({
        username, displayName, email, role,
        legalEntityId, orgUnitId,
        status: userFormActive.checked ? 'ACTIVE' : 'LOCKED',
        lastAccessAt: null,
        mustChangePassword: userFormMustChange.checked,
        tempPassword: temp,
        modules
      });
      appendBitacoraEvent(username, {
        title: 'Alta de cuenta',
        detail: 'Cuenta creada con rol «' + roleName(role) + '»' +
          (temp ? ', inactiva hasta comunicar credenciales.' : '.'),
        actor: user.username || 'admin.acme',
        at: new Date().toISOString()
      });
    }
    saveIamState();
    setUserModal(false);
    renderIamUsers();
    if (createdTemp) {
      confirmModalTitle.textContent = 'Usuario creado';
      confirmModalText.textContent =
        'Usuario «' + username + '» listo. Contraseña temporal: ' + createdTemp;
      confirmModalHint.textContent = 'Debe cambiarla al primer acceso. Entrégala por un canal seguro.';
      confirmModalOk.textContent = 'Entendido';
      confirmModalOk.classList.remove('btn-primary', 'btn-danger', 'btn-ok');
      confirmModalOk.classList.add('btn-primary');
      confirmAction = () => setConfirmModal(false);
      setConfirmModal(true);
    }
  };

  document.querySelectorAll('[data-iam-tab]').forEach((tab) => {
    tab.addEventListener('click', () => setIamTab(tab.dataset.iamTab));
  });
  iamUserSearch.addEventListener('input', renderIamUsers);
  iamUserStatus.addEventListener('change', renderIamUsers);
  iamUserRoleFilter.addEventListener('change', renderIamUsers);
  document.getElementById('btnNewUser').addEventListener('click', () => openUserModal(null));
  document.getElementById('userModalClose').addEventListener('click', () => setUserModal(false));
  document.getElementById('userModalCancel').addEventListener('click', () => setUserModal(false));
  document.getElementById('userModalSave').addEventListener('click', saveUserForm);
  userModalScrim.addEventListener('click', () => setUserModal(false));
  document.getElementById('confirmModalClose').addEventListener('click', () => setConfirmModal(false));
  document.getElementById('confirmModalCancel').addEventListener('click', () => setConfirmModal(false));
  confirmModalScrim.addEventListener('click', () => setConfirmModal(false));
  confirmModalOk.addEventListener('click', () => {
    if (typeof confirmAction === 'function') confirmAction();
  });

  document.addEventListener('click', (e) => {
    if (!iamRowMenu.classList.contains('is-open')) return;
    if (e.target.closest('#iamRowMenu') || e.target.closest('[data-iam-menu]')) return;
    closeIamRowMenu();
  });
  window.addEventListener('scroll', () => {
    if (iamRowMenu.classList.contains('is-open')) closeIamRowMenu();
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (iamRowMenu.classList.contains('is-open')) closeIamRowMenu();
    if (!txModal.hidden) setTxModal(false);
    if (!catModal.hidden) setCatModal(false);
    if (!userModal.hidden) setUserModal(false);
    if (!confirmModal.hidden) setConfirmModal(false);
    if (!bitacoraPanel.hidden) setBitacoraPanel(false);
  });

  let sections = null;
  try {
    sections = JSON.parse(sessionStorage.getItem('erp_menus') || 'null');
  } catch {
    sections = null;
  }
  if (!sections || !sections.length) {
    sections = DEMO_MENUS[userKey];
  }

  renderMenu(sections);
  renderKpis();
  renderInbox();
  renderAlerts();
  renderModuleBlocks(sections);
  statusLine.textContent =
    (user.displayName || 'Usuario') + ' · lanzador + bandeja · ' +
    flattenItems(sections).length + ' accesos de menú';
  const bootParams = new URLSearchParams(location.search);
  const bootPage = bootParams.get('page');
  const bootRoute = bootPage ? '/' + bootPage.replace(/^\//, '') : '';
  if (bootPage === 'usuarios') showUsuarios();
  else if (bootPage === 'bandeja') showBandeja();
  else if (bootPage === 'catalogos') showCatalogos();
  else if (bootPage === 'compras') showCompras(bootParams.get('doc') || null);
  else if (window.ErpOpsModules && window.ErpOpsModules.get(bootRoute)) {
    showOpsModule(bootRoute, bootParams.get('doc') || null);
  } else showDashboard();
  const bootIamTab = (bootParams.get('iam') || '').toUpperCase();
  if (bootPage === 'usuarios' && (bootIamTab === 'ROLES' || bootIamTab === 'MODULES' || bootIamTab === 'USERS')) {
    const bootRole = bootParams.get('role');
    if (bootRole && DEMO_IAM_ROLES.some((r) => r.code === bootRole)) {
      selectedRoleCode = bootRole;
    }
    setIamTab(bootIamTab);
  }
  const bootBitacora = bootParams.get('bitacora');
  if (bootBitacora) {
    const row = iamState.users.find((u) => u.username === bootBitacora);
    if (row) {
      if (bootPage !== 'usuarios') showUsuarios();
      openBitacora(row);
    }
  }
  const bootMenu = bootParams.get('menu');
  if (bootMenu) {
    if (bootPage !== 'usuarios') showUsuarios();
    setIamTab('USERS');
    const btn = document.querySelector('[data-iam-menu="' + bootMenu + '"]');
    const row = iamState.users.find((u) => u.username === bootMenu);
    if (btn && row) openIamRowMenu(btn, row);
  }
})();
