import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string(),
        "stats": z.array(z.object({
          "id": z.string(),
          "value": z.number(),
          "suffix": z.string(),
          "label": z.string(),
          "prefix": z.string()
        }))
      }),
      "howItWorks": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "steps": z.array(z.object({
          "id": z.string(),
          "number": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "ranking": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "topStates": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "uf": z.string(),
          "score": z.number(),
          "status": z.string()
        })),
        "bottomStates": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "uf": z.string(),
          "score": z.number(),
          "status": z.string()
        })),
        "cta": z.string()
      }),
      "reports": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "date": z.string(),
          "entity": z.string(),
          "category": z.string(),
          "description": z.string()
        })),
        "cta": z.string()
      }),
      "cta": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "button": z.string(),
        "note": z.string()
      })
    }),
    sobre: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "subtitle": z.string()
      }),
      "mission": z.object({
        "title": z.string(),
        "text": z.string()
      }),
      "story": z.object({
        "title": z.string(),
        "paragraphs": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        }))
      }),
      "pillars": z.object({
        "title": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "icon": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "methodology": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "steps": z.array(z.object({
          "id": z.string(),
          "number": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "lrf": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "text": z.string(),
        "highlights": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "value": z.string(),
          "description": z.string()
        }))
      }),
      "cta": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "button": z.string(),
        "secondaryButton": z.string()
      })
    }),
    ranking: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "subtitle": z.string()
      }),
      "methodology": z.object({
        "title": z.string(),
        "intro": z.string(),
        "text": z.string(),
        "limitations": z.string(),
        "dimensions": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "weight": z.number(),
          "desc": z.string()
        })),
        "sources": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "desc": z.string()
        }))
      }),
      "summary": z.object({
        "title": z.string(),
        "totalEntes": z.number(),
        "conformes": z.number(),
        "alerta": z.number(),
        "criticos": z.number(),
        "mediaGeral": z.number(),
        "referencia": z.string()
      }),
      "filters": z.object({
        "searchPlaceholder": z.string(),
        "categories": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "value": z.string()
        })),
        "regions": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "value": z.string()
        }))
      }),
      "legend": z.object({
        "items": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "range": z.string(),
          "color": z.string()
        }))
      }),
      "entities": z.array(z.object({
        "id": z.string(),
        "rank": z.number(),
        "name": z.string(),
        "uf": z.string(),
        "category": z.string(),
        "region": z.string(),
        "score": z.number(),
        "status": z.string(),
        "pessoal": z.number(),
        "divida": z.number(),
        "credito": z.number(),
        "transparencia": z.number()
      }))
    }),
    painel: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "subtitle": z.string()
      }),
      "kpis": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "sub": z.string()
      })),
      "kpisByEntity": z.array(z.object({
        "value": z.string(),
        "entes": z.string(),
        "conformidade": z.string(),
        "icf": z.string(),
        "alertas": z.string()
      })),
      "filters": z.object({
        "entityLabel": z.string(),
        "indicatorLabel": z.string(),
        "periodLabel": z.string(),
        "entities": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "value": z.string()
        })),
        "indicators": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "value": z.string()
        })),
        "periods": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "value": z.string()
        }))
      }),
      "pessoalSeries": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "years": z.array(z.string()),
        "periodValues": z.array(z.string()),
        "limits": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "value": z.number(),
          "color": z.string()
        })),
        "series": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "color": z.string(),
          "values": z.array(z.number())
        }))
      }),
      "dividaSeries": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "years": z.array(z.string()),
        "periodValues": z.array(z.string()),
        "series": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "color": z.string(),
          "values": z.array(z.number())
        }))
      }),
      "conformidadeDistribuicao": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "bars": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "pct": z.number(),
          "color": z.string()
        }))
      }),
      "destaques": z.object({
        "title": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "type": z.string(),
          "title": z.string(),
          "text": z.string()
        }))
      }),
      "metodologia": z.object({
        "title": z.string(),
        "intro": z.string(),
        "graficos": z.array(z.object({
          "id": z.string(),
          "titulo": z.string(),
          "descricao": z.string()
        })),
        "indicadores": z.array(z.object({
          "id": z.string(),
          "nome": z.string(),
          "def": z.string()
        })),
        "aviso": z.string()
      }),
      "fonte": z.string()
    }),
    relatorios: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "subtitle": z.string()
      }),
      "filters": z.object({
        "searchPlaceholder": z.string(),
        "categoryLabel": z.string(),
        "yearLabel": z.string(),
        "categories": z.array(z.object({
          "id": z.string(),
          "value": z.string(),
          "label": z.string()
        })),
        "years": z.array(z.object({
          "id": z.string(),
          "value": z.string(),
          "label": z.string()
        }))
      }),
      "featured": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "description": z.string(),
        "meta": z.string(),
        "badge": z.string(),
        "downloadLabel": z.string(),
        "downloadUrl": z.string()
      }),
      "publications": z.array(z.object({
        "id": z.string(),
        "category": z.string(),
        "year": z.string(),
        "title": z.string(),
        "description": z.string(),
        "date": z.string(),
        "pages": z.number(),
        "badge": z.string(),
        "downloadUrl": z.string()
      })),
      "stats": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      })),
      "cta": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "placeholder": z.string(),
        "button": z.string(),
        "disclaimer": z.string()
      })
    }),
    contato: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "subtitle": z.string()
      }),
      "form": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "fields": z.object({
          "name": z.string(),
          "email": z.string(),
          "subject": z.string(),
          "message": z.string(),
          "messagePlaceholder": z.string()
        }),
        "subjects": z.array(z.object({
          "id": z.string(),
          "value": z.string(),
          "label": z.string()
        })),
        "submitLabel": z.string(),
        "sendingLabel": z.string(),
        "successTitle": z.string(),
        "successText": z.string(),
        "errorText": z.string()
      }),
      "info": z.object({
        "title": z.string(),
        "email": z.string(),
        "emailLabel": z.string(),
        "responseTime": z.string(),
        "responseTimeLabel": z.string(),
        "availability": z.string(),
        "availabilityLabel": z.string()
      }),
      "topics": z.object({
        "title": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "icon": z.string(),
          "title": z.string(),
          "text": z.string()
        }))
      })
    }),
    codigo: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "title": z.string(),
        "subtitle": z.string()
      }),
      "github": z.object({
        "label": z.string(),
        "url": z.string(),
        "buttonLabel": z.string(),
        "note": z.string()
      }),
      "license": z.object({
        "title": z.string(),
        "name": z.string(),
        "year": z.string(),
        "holder": z.string(),
        "summary": z.string(),
        "fullText": z.string()
      }),
      "stack": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "category": z.string(),
          "name": z.string(),
          "description": z.string(),
          "icon": z.string()
        }))
      }),
      "architecture": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "path": z.string(),
          "description": z.string()
        }))
      }),
      "contribute": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "steps": z.array(z.object({
          "id": z.string(),
          "number": z.string(),
          "title": z.string(),
          "description": z.string()
        }))
      }),
      "cta": z.object({
        "title": z.string(),
        "subtitle": z.string(),
        "button": z.string(),
        "buttonUrl": z.string()
      })
    })
  }
};
export type Schemas = typeof schemas;