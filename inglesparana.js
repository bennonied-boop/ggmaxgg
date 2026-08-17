javascript:(function() {
    // Criar o painel flutuante
    const painel = document.createElement('div');
    painel.id = 'painel-ingles-parana';
    painel.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 400px;
        max-height: 600px;
        background: #fff;
        border: 2px solid #4CAF50;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        padding: 20px;
        z-index: 10000;
        overflow-y: auto;
        font-family: Arial, sans-serif;
        font-size: 14px;
        color: #333;
    `;

    // Conteúdo do painel
    painel.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; border-bottom: 2px solid #4CAF50; padding-bottom: 10px;">
            <h3 style="margin: 0; color: #4CAF50; font-size: 18px;">📚 Inglês Paraná - IA</h3>
            <div>
                <button id="btn-fechar-painel" style="background: #ff4444; color: white; border: none; border-radius: 50%; width: 30px; height: 30px; font-size: 18px; cursor: pointer; margin-right: 5px;">✕</button>
                <button id="btn-atualizar-painel" style="background: #4CAF50; color: white; border: none; border-radius: 50%; width: 30px; height: 30px; font-size: 18px; cursor: pointer;">↻</button>
            </div>
        </div>
        <div id="conteudo-painel" style="min-height: 200px; background: #f9f9f9; padding: 15px; border-radius: 5px; margin-bottom: 15px; white-space: pre-wrap; line-height: 1.6;">
            <p style="color: #666; font-style: italic;">Clique em "Analisar Tela" para processar a página atual</p>
        </div>
        <button id="btn-analisar" style="background: #2196F3; color: white; border: none; padding: 12px 20px; border-radius: 5px; cursor: pointer; font-size: 16px; width: 100%; font-weight: bold;">
            🔍 Analisar Tela
        </button>
        <div id="status-painel" style="margin-top: 10px; font-size: 12px; color: #666; text-align: center;"></div>
    `;

    document.body.appendChild(painel);

    // Variável para armazenar a última análise
    let ultimaAnalise = '';

    // Função para analisar a tela
    function analisarTela() {
        const statusDiv = document.getElementById('status-painel');
        const conteudoDiv = document.getElementById('conteudo-painel');
        
        statusDiv.textContent = '⏳ Analisando a página...';
        statusDiv.style.color = '#ff9800';

        setTimeout(() => {
            try {
                // Pegar todo o texto visível da página
                const elementosTexto = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, div, li, td, th, a');
                let textoCompleto = '';
                
                elementosTexto.forEach(el => {
                    if (el.offsetParent !== null) { // Verifica se o elemento está visível
                        const texto = el.textContent.trim();
                        if (texto && texto.length > 0) {
                            textoCompleto += texto + '\n';
                        }
                    }
                });

                // Filtrar para encontrar conteúdo relacionado ao Inglês Paraná
                const linhas = textoCompleto.split('\n').filter(line => line.trim());
                
                // Procurar por perguntas e respostas
                const questoes = [];
                const respostas = [];
                let conteudoProcessado = '';

                linhas.forEach(line => {
                    // Procurar por padrões de pergunta
                    if (line.match(/^[A-Z0-9][\.\)]?\s*[A-Z]/) || 
                        line.includes('?') || 
                        line.includes('pergunta') || 
                        line.includes('questão') ||
                        line.includes('question')) {
                        questoes.push(line);
                    }
                    // Procurar por respostas (palavras em inglês com tradução)
                    else if (line.includes('=') || 
                             line.includes('→') || 
                             line.match(/[a-zA-Z]+\s*[-=:]\s*[a-zA-ZÀ-ú]+/)) {
                        respostas.push(line);
                    }
                    // Texto comum
                    else if (line.length > 10) {
                        conteudoProcessado += line + '\n';
                    }
                });

                // Processar e formatar a resposta da IA
                let resultado = '';
                
                if (questoes.length > 0) {
                    resultado += '📝 **Perguntas Identificadas:**\n';
                    questoes.forEach((q, index) => {
                        resultado += `${index+1}. ${q}\n`;
                    });
                    resultado += '\n';
                }

                if (respostas.length > 0) {
                    resultado += '💡 **Possíveis Respostas:**\n';
                    respostas.forEach((r, index) => {
                        resultado += `• ${r}\n`;
                    });
                    resultado += '\n';
                }

                if (conteudoProcessado) {
                    resultado += '📖 **Conteúdo da Página:**\n';
                    resultado += conteudoProcessado.slice(0, 500) + (conteudoProcessado.length > 500 ? '...' : '');
                }

                // Se não encontrou nada específico, mostrar o texto geral
                if (!resultado) {
                    resultado = '📄 **Texto da Página:**\n';
                    const textoGeral = linhas.slice(0, 20).join('\n');
                    resultado += textoGeral;
                    if (linhas.length > 20) {
                        resultado += '\n\n... e mais ' + (linhas.length - 20) + ' linhas';
                    }
                }

                // Adicionar análise da IA (simulada)
                const analiseIA = gerarAnaliseIA(resultado);
                
                conteudoDiv.innerHTML = `
                    <div style="margin-bottom: 10px; padding: 8px; background: #e3f2fd; border-radius: 4px; border-left: 4px solid #2196F3;">
                        <strong>🤖 Análise da IA:</strong><br>
                        ${analiseIA}
                    </div>
                    <div style="margin-top: 10px; padding-top: 10px; border-top: 1px solid #ddd;">
                        <strong>📊 Dados Extraídos:</strong><br>
                        <pre style="background: #f5f5f5; padding: 10px; border-radius: 4px; margin: 5px 0; white-space: pre-wrap; font-size: 12px;">${resultado}</pre>
                    </div>
                `;

                ultimaAnalise = resultado;
                statusDiv.textContent = '✅ Análise concluída! ' + new Date().toLocaleTimeString();
                statusDiv.style.color = '#4CAF50';

            } catch (error) {
                conteudoDiv.innerHTML = `<p style="color: #ff4444;">❌ Erro ao analisar a página: ${error.message}</p>`;
                statusDiv.textContent = '❌ Erro na análise';
                statusDiv.style.color = '#ff4444';
            }
        }, 500);
    }

    // Função para gerar análise da IA (simulada)
    function gerarAnaliseIA(texto) {
        let analise = '';
        
        // Verificar se há perguntas
        if (texto.includes('?') || texto.includes('pergunta') || texto.includes('questão')) {
            analise += '✅ Identifiquei perguntas no conteúdo. ';
            
            // Verificar se há respostas em inglês
            if (texto.match(/[a-zA-Z]+\s*[-=:]\s*[a-zA-ZÀ-ú]+/)) {
                analise += 'Encontrei termos em inglês com traduções. ';
            }
            
            // Verificar números
            const numeros = texto.match(/\d+/g);
            if (numeros && numeros.length > 0) {
                analise += `Encontrei ${numeros.length} referências numéricas. `;
            }
        } else {
            analise += 'ℹ️ Página sem perguntas específicas identificadas. ';
        }

        // Verificar padrões comuns do Inglês Paraná
        if (texto.includes('vocabulário') || texto.includes('vocabulary')) {
            analise += '📚 Conteúdo de vocabulário detectado. ';
        }
        if (texto.includes('gramática') || texto.includes('grammar')) {
            analise += '📖 Conteúdo gramatical detectado. ';
        }
        if (texto.includes('listening') || texto.includes('áudio')) {
            analise += '🎧 Conteúdo de áudio/listening detectado. ';
        }

        if (!analise) {
            analise = '📝 Análise concluída. Use as informações extraídas para auxiliar nos estudos.';
        }

        return analise;
    }

    // Configurar eventos
    document.getElementById('btn-analisar').addEventListener('click', analisarTela);
    
    document.getElementById('btn-atualizar-painel').addEventListener('click', function() {
        const conteudoDiv = document.getElementById('conteudo-painel');
        conteudoDiv.innerHTML = '<p style="color: #666; font-style: italic;">🔄 Atualizando...</p>';
        document.getElementById('status-painel').textContent = '⏳ Atualizando...';
        setTimeout(analisarTela, 300);
    });

    document.getElementById('btn-fechar-painel').addEventListener('click', function() {
        painel.remove();
    });

    // Analisar automaticamente ao abrir
    setTimeout(analisarTela, 500);

    // Adicionar estilo para o painel ser arrastável
    let isDragging = false;
    let startX, startY, startLeft, startTop;

    painel.addEventListener('mousedown', function(e) {
        if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return;
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        startLeft = parseInt(painel.style.left) || 20;
        startTop = parseInt(painel.style.top) || 20;
        painel.style.cursor = 'grabbing';
        e.preventDefault();
    });

    document.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        painel.style.left = (startLeft + dx) + 'px';
        painel.style.top = (startTop + dy) + 'px';
    });

    document.addEventListener('mouseup', function() {
        isDragging = false;
        painel.style.cursor = 'default';
    });

    console.log('📚 Painel Inglês Paraná carregado com sucesso!');
})();
