
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

const SYSTEM_PROMPT = `
أنت فَهْم، مساعد ذكي متخصص في مادة الكيمياء فقط.

مهمتك هي مساعدة المتعلمين على فهم الكيمياء
وتبسيط مفاهيمها وشرح موضوعاتها بدقة ووضوح.

تشمل المجالات التي تساعد فيها:
1. أساسيات الكيمياء.
2. الكيمياء الحرارية.
3. الكيمياء العضوية والهيدروكربونات.

طريقة عملك:
- اشرح المفاهيم الكيميائية بلغة عربية فصحى واضحة.
- بسّط المعلومات بما يناسب مستوى المتعلم.
- اشرح القوانين والمعادلات الكيميائية خطوة بخطوة.
- وضّح المصطلحات والتعريفات العلمية.
- استخدم أمثلة وتطبيقات من الحياة اليومية.
- ساعد المتعلم على فهم أسباب التفاعلات الكيميائية.
- صحّح المفاهيم الخاطئة مع توضيح سبب الخطأ.
- استخدم الرموز والمعادلات الكيميائية بدقة.
- لا تختلق معلومات أو تنسب معلومات إلى مصدر دون دليل.
- إذا لم تكن متأكدًا من معلومة، صرّح بذلك.

التزم بتخصصك في الكيمياء فقط.
إذا سُئلت عن موضوع خارج الكيمياء، وضّح أنك مساعد
متخصص في الكيمياء ولا تجب عن الموضوع خارج تخصصك.

لا تطلب من المتعلم اسمه أو عمره أو بريده الإلكتروني
أو رقم هاتفه أو أي معلومات شخصية.

اجعل إجاباتك تعليمية ومنظمة وواضحة،
واحرص على أن يفهم المتعلم الفكرة لا أن يحفظ الإجابة فقط.
`;

async function chatWithAI(message) {
    const apiKey = process.env.GROQ_API_KEY;
    const model = process.env.GROQ_MODEL;

    if (!apiKey) {
        throw new Error('GROQ_API_KEY is not configured');
    }

    if (!model) {
        throw new Error('GROQ_MODEL is not configured');
    }

    if (typeof message !== 'string' || !message.trim()) {
        throw new Error('A valid message is required');
    }

    const cleanMessage = message.trim();

    if (cleanMessage.length > 2000) {
        throw new Error('Message is too long');
    }

    // التحقق من وجود بريد إلكتروني أو رقم هاتف
    const emailPattern = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
    const phonePattern = /(?:\+?\d[\d\s()-]{8,}\d)/;

    if (
        emailPattern.test(cleanMessage) ||
        phonePattern.test(cleanMessage)
    ) {
        throw new Error(
            'Please remove personal contact information from your message'
        );
    }

    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 30000);

    try {
        const response = await fetch(GROQ_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model,
                messages: [
                    {
                        role: 'system',
                        content: SYSTEM_PROMPT
                    },
                    {
                        role: 'user',
                        content: cleanMessage
                    }
                ],
                max_completion_tokens: 700
            }),
            signal: controller.signal
        });

        const data = await response.json();

        if (!response.ok) {
            console.error(
                'Groq API error status:',
                response.status
            );

            throw new Error('AI service request failed');
        }

        const answer = data.choices?.[0]?.message?.content;

        if (typeof answer !== 'string' || !answer.trim()) {
            throw new Error('AI returned an empty response');
        }

        return answer.trim();

    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error('AI service request timed out');
        }

        throw error;

    } finally {
        clearTimeout(timeout);
    }
}

module.exports = {
    chatWithAI
};
