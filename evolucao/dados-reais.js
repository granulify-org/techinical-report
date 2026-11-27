// Arquivo gerado por data/gerar-dados-reais.mjs. Não edite à mão.
const GSMRealData = {
  t0: {
    source: "data/sim-gsm-base-metrics.json",
    config: {"clipping_limit":1.5,"zero_threshold":0.001,"variation_threshold":0.001,"efficiency_limit":0.99,"calibration_window":12,"minimum_calibration_periods":3},
    dimensions: [
      [["DS",-1],["EV",-1]],
      [["CHURN",-1],["CFR",-1]],
      [["TC",1],["CS_DENS",-1],["CC_DENS",-1]],
      [["KCOST",-1],["HRISK",-1]]
    ],
    rows: [
      {"period":"202309","CNS":43,"metrics":{"DS":0.391,"EV":2.142,"CHURN":22,"CFR":0,"TC":89.26,"CS_DENS":8.811,"CC_DENS":0.486,"KCOST":18,"HRISK":0}},
      {"period":"202310","CNS":44,"metrics":{"DS":0.375,"EV":2.889,"CHURN":28,"CFR":3.12,"TC":89.12,"CS_DENS":9.325,"CC_DENS":0.45,"KCOST":17,"HRISK":0}},
      {"period":"202311","CNS":45,"metrics":{"DS":0.375,"EV":2.645,"CHURN":41,"CFR":7.69,"TC":88.85,"CS_DENS":12.738,"CC_DENS":0.405,"KCOST":31,"HRISK":0}},
      {"period":"202312","CNS":48,"metrics":{"DS":0.346,"EV":4.541,"CHURN":14,"CFR":0,"TC":90.3,"CS_DENS":10.83,"CC_DENS":0.404,"KCOST":35,"HRISK":0}},
      {"period":"202401","CNS":50,"metrics":{"DS":0.333,"EV":2.873,"CHURN":21,"CFR":4.76,"TC":92.4,"CS_DENS":7.551,"CC_DENS":0.388,"KCOST":36,"HRISK":0}},
      {"period":"202402","CNS":51,"metrics":{"DS":0.333,"EV":3.483,"CHURN":51,"CFR":3.85,"TC":90.42,"CS_DENS":7.32,"CC_DENS":0.38,"KCOST":45,"HRISK":3.85}},
      {"period":"202403","CNS":51,"metrics":{"DS":0.333,"EV":3.195,"CHURN":39,"CFR":7.89,"TC":90.07,"CS_DENS":7.615,"CC_DENS":0.365,"KCOST":34,"HRISK":2.63}},
      {"period":"202404","CNS":54,"metrics":{"DS":0.3,"EV":2.457,"CHURN":24,"CFR":8.33,"TC":90.31,"CS_DENS":8.019,"CC_DENS":0.352,"KCOST":40,"HRISK":0}},
      {"period":"202405","CNS":54,"metrics":{"DS":0.281,"EV":3.52,"CHURN":40,"CFR":20,"TC":90.39,"CS_DENS":7.864,"CC_DENS":0.339,"KCOST":63,"HRISK":2.5}},
      {"period":"202406","CNS":56,"metrics":{"DS":0.273,"EV":1.944,"CHURN":12,"CFR":8.33,"TC":88.39,"CS_DENS":8.333,"CC_DENS":0.317,"KCOST":67,"HRISK":0}},
      {"period":"202407","CNS":57,"metrics":{"DS":0.303,"EV":2.972,"CHURN":12,"CFR":0,"TC":89.36,"CS_DENS":8.723,"CC_DENS":0.308,"KCOST":65,"HRISK":30.77}},
      {"period":"202408","CNS":62,"metrics":{"DS":0.303,"EV":3.598,"CHURN":6,"CFR":0,"TC":88.93,"CS_DENS":8.739,"CC_DENS":0.304,"KCOST":56,"HRISK":60}},
      {"period":"202409","CNS":60,"metrics":{"DS":0.303,"EV":1.303,"CHURN":1,"CFR":5.33,"TC":90.67,"CS_DENS":8.076,"CC_DENS":0.303,"KCOST":50,"HRISK":8.31}}
    ]
  },
  t1: {
    source: "data/sim-gsm-real-01-metrics.json",
    config: {"clipping_limit":1.5,"zero_threshold":0.001,"variation_threshold":0.001,"efficiency_limit":0.99,"pareto_cost_metric":"OP_TC","calibration_window":12,"minimum_calibration_periods":3},
    dimensions: [
      [["DEV_TMS",-1],["DEV_SPD",-1],["DEV_EFV",1]],
      [["DEP_CHURN",-1],["DEP_CFR",-1]],
      [["CODE_COV",1],["CODE_SMK",-1],["CODE_CYC",-1],["CODE_VUL",-1]],
      [["OP_TC",-1],["OP_TB",-1]]
    ],
    rows: [
      {"period":"202506","CNS":49,"metrics":{"DEV_TMS":5,"DEV_SPD":9,"DEV_EFV":1,"OP_TC":5189.974,"OP_TB":87,"DEP_CHURN":25,"DEP_CFR":5,"CODE_COV":0,"CODE_SMK":0,"CODE_CYC":0,"CODE_VUL":0,"CODE_LOC":0}},
      {"period":"202507","CNS":51,"metrics":{"DEV_TMS":4,"DEV_SPD":12,"DEV_EFV":0.97,"OP_TC":3183.688,"OP_TB":175,"DEP_CHURN":18,"DEP_CFR":1,"CODE_COV":0,"CODE_SMK":0,"CODE_CYC":0,"CODE_VUL":0,"CODE_LOC":0}},
      {"period":"202508","CNS":56,"metrics":{"DEV_TMS":5,"DEV_SPD":11,"DEV_EFV":1,"OP_TC":3005.245,"OP_TB":54,"DEP_CHURN":20,"DEP_CFR":2,"CODE_COV":92.11,"CODE_SMK":5.814,"CODE_CYC":64.419,"CODE_VUL":0,"CODE_LOC":1.773}},
      {"period":"202509","CNS":59,"metrics":{"DEV_TMS":5,"DEV_SPD":11,"DEV_EFV":1,"OP_TC":2902.615,"OP_TB":158,"DEP_CHURN":25,"DEP_CFR":3,"CODE_COV":92.803,"CODE_SMK":9.147,"CODE_CYC":75.408,"CODE_VUL":0,"CODE_LOC":1.614}},
      {"period":"202510","CNS":64,"metrics":{"DEV_TMS":5,"DEV_SPD":12,"DEV_EFV":1,"OP_TC":2966.901,"OP_TB":83,"DEP_CHURN":19,"DEP_CFR":1,"CODE_COV":93.342,"CODE_SMK":0.892,"CODE_CYC":80.686,"CODE_VUL":0,"CODE_LOC":1.601}},
      {"period":"202511","CNS":64,"metrics":{"DEV_TMS":5,"DEV_SPD":12,"DEV_EFV":0.949,"OP_TC":2790.464,"OP_TB":187,"DEP_CHURN":12,"DEP_CFR":1,"CODE_COV":93.495,"CODE_SMK":0.884,"CODE_CYC":81.292,"CODE_VUL":0,"CODE_LOC":1.616}},
      {"period":"202512","CNS":68,"metrics":{"DEV_TMS":4,"DEV_SPD":17,"DEV_EFV":1,"OP_TC":2957.394,"OP_TB":127,"DEP_CHURN":19,"DEP_CFR":5,"CODE_COV":94.403,"CODE_SMK":1.511,"CODE_CYC":88.341,"CODE_VUL":0,"CODE_LOC":1.826}},
      {"period":"202601","CNS":77,"metrics":{"DEV_TMS":5,"DEV_SPD":15,"DEV_EFV":0.949,"OP_TC":3194.933,"OP_TB":94,"DEP_CHURN":12,"DEP_CFR":2,"CODE_COV":94.672,"CODE_SMK":2.35,"CODE_CYC":88.077,"CODE_VUL":0,"CODE_LOC":1.915}},
      {"period":"202602","CNS":89,"metrics":{"DEV_TMS":5,"DEV_SPD":17,"DEV_EFV":1,"OP_TC":2882.613,"OP_TB":42,"DEP_CHURN":5,"DEP_CFR":0,"CODE_COV":94.773,"CODE_SMK":2.391,"CODE_CYC":88.426,"CODE_VUL":0,"CODE_LOC":1.854}},
      {"period":"202603","CNS":94,"metrics":{"DEV_TMS":5,"DEV_SPD":18,"DEV_EFV":0.98,"OP_TC":3190.564,"OP_TB":83,"DEP_CHURN":19,"DEP_CFR":1,"CODE_COV":94.889,"CODE_SMK":2.728,"CODE_CYC":89.023,"CODE_VUL":0,"CODE_LOC":1.94}},
      {"period":"202604","CNS":109,"metrics":{"DEV_TMS":4,"DEV_SPD":27,"DEV_EFV":1,"OP_TC":5650.062,"OP_TB":114,"DEP_CHURN":25,"DEP_CFR":4,"CODE_COV":95.006,"CODE_SMK":3.179,"CODE_CYC":85.771,"CODE_VUL":0,"CODE_LOC":2.075}},
      {"period":"202605","CNS":116,"metrics":{"DEV_TMS":7,"DEV_SPD":16,"DEV_EFV":0.912,"OP_TC":25915.348,"OP_TB":62,"DEP_CHURN":24,"DEP_CFR":7,"CODE_COV":95.099,"CODE_SMK":3.279,"CODE_CYC":87.468,"CODE_VUL":0,"CODE_LOC":2.133}}
    ]
  },
  t2: {
    source: "data/sim-gsm-real-02-metrics.json",
    config: {"clipping_limit":1.5,"zero_threshold":0.001,"variation_threshold":0.001,"efficiency_limit":0.99,"pareto_cost_metric":"OP_TC","calibration_window":12,"minimum_calibration_periods":3},
    dimensions: [
      [["DEV_TMS",-1],["DEV_SPD",-1],["DEV_EFV",1]],
      [["DEP_CHURN",-1],["DEP_CFR",-1]],
      [["CODE_COV",1],["CODE_SMK",-1],["CODE_CYC",-1]],
      [["OP_TC",-1],["OP_TB",-1]]
    ],
    rows: [
      {"period":"202506","CNS":1,"metrics":{"DEV_TMS":7,"DEV_SPD":0,"DEV_EFV":0.99,"OP_TC":385.18,"OP_TB":0,"DEP_CHURN":0,"DEP_CFR":0,"CODE_COV":0,"CODE_SMK":0,"CODE_CYC":0,"CODE_VUL":0,"CODE_LOC":0}},
      {"period":"202507","CNS":1,"metrics":{"DEV_TMS":8,"DEV_SPD":0,"DEV_EFV":0.974,"OP_TC":382.86,"OP_TB":0,"DEP_CHURN":0,"DEP_CFR":0,"CODE_COV":0,"CODE_SMK":0,"CODE_CYC":0,"CODE_VUL":0,"CODE_LOC":0}},
      {"period":"202508","CNS":13,"metrics":{"DEV_TMS":8,"DEV_SPD":1,"DEV_EFV":0.978,"OP_TC":407.13,"OP_TB":0,"DEP_CHURN":0,"DEP_CFR":0,"CODE_COV":82.817,"CODE_SMK":5.607,"CODE_CYC":36.715,"CODE_VUL":0.149,"CODE_LOC":1.55}},
      {"period":"202509","CNS":17,"metrics":{"DEV_TMS":8,"DEV_SPD":2,"DEV_EFV":0.996,"OP_TC":516.27,"OP_TB":0,"DEP_CHURN":10,"DEP_CFR":1,"CODE_COV":87.267,"CODE_SMK":3.996,"CODE_CYC":41.242,"CODE_VUL":0.111,"CODE_LOC":1.689}},
      {"period":"202510","CNS":17,"metrics":{"DEV_TMS":8,"DEV_SPD":2,"DEV_EFV":0.918,"OP_TC":524.9,"OP_TB":3,"DEP_CHURN":7,"DEP_CFR":1,"CODE_COV":87.769,"CODE_SMK":4.974,"CODE_CYC":44.779,"CODE_VUL":0.118,"CODE_LOC":1.502}},
      {"period":"202511","CNS":18,"metrics":{"DEV_TMS":7,"DEV_SPD":2,"DEV_EFV":1,"OP_TC":516.23,"OP_TB":127,"DEP_CHURN":5,"DEP_CFR":1,"CODE_COV":87.863,"CODE_SMK":5.413,"CODE_CYC":45.676,"CODE_VUL":0.119,"CODE_LOC":1.489}},
      {"period":"202512","CNS":18,"metrics":{"DEV_TMS":8,"DEV_SPD":2,"DEV_EFV":0.883,"OP_TC":595.04,"OP_TB":85,"DEP_CHURN":5,"DEP_CFR":3,"CODE_COV":87.838,"CODE_SMK":5.342,"CODE_CYC":45.78,"CODE_VUL":0.117,"CODE_LOC":1.509}},
      {"period":"202601","CNS":18,"metrics":{"DEV_TMS":8,"DEV_SPD":2,"DEV_EFV":0.893,"OP_TC":603.24,"OP_TB":8,"DEP_CHURN":7,"DEP_CFR":2,"CODE_COV":87.875,"CODE_SMK":5.541,"CODE_CYC":46.029,"CODE_VUL":0.116,"CODE_LOC":1.518}},
      {"period":"202602","CNS":18,"metrics":{"DEV_TMS":8,"DEV_SPD":2,"DEV_EFV":1,"OP_TC":543.48,"OP_TB":56,"DEP_CHURN":1,"DEP_CFR":0,"CODE_COV":89.263,"CODE_SMK":3.921,"CODE_CYC":48.568,"CODE_VUL":0.123,"CODE_LOC":1.53}},
      {"period":"202603","CNS":17,"metrics":{"DEV_TMS":7,"DEV_SPD":2,"DEV_EFV":1,"OP_TC":590.1,"OP_TB":0,"DEP_CHURN":3,"DEP_CFR":3,"CODE_COV":89.375,"CODE_SMK":3.615,"CODE_CYC":48.933,"CODE_VUL":0.117,"CODE_LOC":1.608}},
      {"period":"202604","CNS":17,"metrics":{"DEV_TMS":6,"DEV_SPD":2,"DEV_EFV":1,"OP_TC":602.69,"OP_TB":47,"DEP_CHURN":8,"DEP_CFR":0,"CODE_COV":88.456,"CODE_SMK":3.884,"CODE_CYC":47.592,"CODE_VUL":0.113,"CODE_LOC":1.657}},
      {"period":"202605","CNS":17,"metrics":{"DEV_TMS":6,"DEV_SPD":2,"DEV_EFV":0.98,"OP_TC":608.71,"OP_TB":0,"DEP_CHURN":0,"DEP_CFR":1,"CODE_COV":88.456,"CODE_SMK":3.884,"CODE_CYC":47.592,"CODE_VUL":0.113,"CODE_LOC":1.657}}
    ]
  }
};
