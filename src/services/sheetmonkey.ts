interface SheetMonkeyResponse {
  success: boolean;
  message?: string;
}

export interface ContactFormData {
  nome: string;
  telefone: string;
  produto: string;
  mensagem: string;
  timestamp?: string;
  origem?: string;
}

export interface PhoneData {
  telefone: string;
  timestamp?: string;
  origem?: string;
}

const SHEETMONKEY_API_URL = 'https://api.sheetmonkey.io/form/ahoeVkydu1cxh7XChYm8Ao';

export async function sendToSheetMonkey(data: ContactFormData | PhoneData): Promise<SheetMonkeyResponse> {
  try {
    const dataWithTimestamp = {
      ...data,
      timestamp: new Date().toLocaleString('pt-BR'),
      origem: data.origem || 'Website'
    };

    const response = await fetch(SHEETMONKEY_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(dataWithTimestamp),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return {
      success: true,
      message: 'Dados enviados com sucesso!'
    };
  } catch (error) {
    console.error('Erro ao enviar dados para SheetMonkey:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Erro desconhecido'
    };
  }
}

export async function sendContactForm(formData: ContactFormData): Promise<SheetMonkeyResponse> {
  return sendToSheetMonkey({
    ...formData,
    origem: 'Formulário de Contato'
  });
}

export async function sendPhoneCapture(phone: string): Promise<SheetMonkeyResponse> {
  return sendToSheetMonkey({
    telefone: phone,
    origem: 'Página Inicial'
  });
}
