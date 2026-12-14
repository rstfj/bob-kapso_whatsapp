import { START, Workflow } from '@kapso/workflows';

const workflow = new Workflow("workflow", {
  name: "مساعد نادر الشخصي",
  status: "active",
});

workflow.addNode(START, {
  "position": {
    "x": 100,
    "y": 100
  }
});

workflow.addTrigger({
  "active": true,
  "type": "inbound_message",
  "phoneNumberId": "YOUR_WHATSAPP_PHONE_NUMBER_ID"
});

workflow.addNode("decide_1796579751643", {
  "config": {
    "decision_type": "function",
    "conditions": [
      {
        "id": "d90dcb0d-3a8f-48aa-b29a-a5d6dc07a42e",
        "label": "reply",
        "description": "المساعد يرسل الرد"
      },
      {
        "id": "3436194a-69df-451b-9d09-40e50a2cbfd6",
        "label": "handoff",
        "description": "تحتاج المحادثة إلى نادر"
      },
      {
        "id": "f95a331a-7991-411b-8613-1f2c4cc27534",
        "label": "silent",
        "description": "نادر يرد الآن؛ إنهاء التنفيذ دون إرسال رسالة"
      }
    ],
    "llm_configuration": {
      "context": {
        "custom": {
          "text": "",
          "enabled": false
        },
        "events": {
          "enabled": true,
          "max_count": null,
          "include_types": []
        },
        "history": {
          "enabled": true,
          "message_limit": null
        },
        "variables": {
          "enabled": true,
          "namespaces": [
            "vars",
            "system",
            "context"
          ],
          "selected_keys": []
        }
      }
    },
    "function_name": "nader-route",
    "function_slug": "nader-route"
  },
  "nodeType": "decide",
  "type": "raw"
}, {
  "position": {
    "x": 200,
    "y": 420
  },
  "displayName": "Decision: Function"
});

workflow.addNode("function_1796579736871", {
  "config": {
    "function_name": "nader-personal-reply",
    "save_response_to": null,
    "function_slug": "nader-personal-reply"
  },
  "nodeType": "function",
  "type": "raw"
}, {
  "position": {
    "x": 40,
    "y": 260
  },
  "displayName": "Function: nader-personal-reply"
});

workflow.addNode("function_1796595937809", {
  "config": {
    "function_name": "bob-silent-end",
    "save_response_to": null,
    "function_slug": "bob-silent-end"
  },
  "nodeType": "function",
  "type": "raw"
}, {
  "position": {
    "x": 640,
    "y": 420
  },
  "displayName": "Function: bob-silent-end"
});

workflow.addNode("handoff_1796579790197", {
  "config": {
    "reason": null,
    "context_data": null
  },
  "nodeType": "handoff",
  "type": "raw"
}, {
  "position": {
    "x": 480,
    "y": 180
  },
  "displayName": "Handoff"
});

workflow.addNode("send_text_1796579800509", {
  "config": {
    "whatsapp_config_id": null,
    "phone_number_id": null,
    "message": "{{vars.reply}}",
    "delay_seconds": 0,
    "provider_model_id": null,
    "provider_model_name": null,
    "ai_field_config": {},
    "to_phone_number": null
  },
  "nodeType": "send_text",
  "type": "raw"
}, {
  "position": {
    "x": 540,
    "y": 300
  },
  "displayName": "Send Text Message"
});

workflow.addEdge(START, "function_1796579736871");

workflow.addEdge("decide_1796579751643", "send_text_1796579800509", {
  "label": "reply"
});

workflow.addEdge("decide_1796579751643", "handoff_1796579790197", {
  "label": "handoff"
});

workflow.addEdge("decide_1796579751643", "function_1796595937809", {
  "label": "silent"
});

workflow.addEdge("function_1796579736871", "decide_1796579751643");

export default workflow;
