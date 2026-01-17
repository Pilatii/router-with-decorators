# Router with decorators

Criei esse projeto porque durante a construção de um outro projeto (vanilla-stateful-auth) percebi que o gerenciamento de e controle de rotas não era tão simples quanto parecia. Isso me deu a ideia de fazer esse projeto com o objetivo de entender como isso funciona.

Umas das primeiras decisões que encontrei foi de como armazenar as rotas. A primeira ideia foi usar um Map com chave compostas de método + path, porem, apos algumas pesquisas acabei me deparando com a Radix Tree. Cada parte da URL vira um nível da árvore, e a busca sempre tenta primeiro caminhos estáticos, depois parâmetros dinâmicos e por último wildcards. Com isso, a busca das rotas não depende do número total de rotas registradas, mas apenas do número de segmentos do caminho.

Na implementação dos decorators, uma coisa que me chamou atenção foi que os decorators de método rodam antes dos de classe, o que muda completamente a forma como você pode organizar a montagem das rotas. Em vez de tentar registrar tudo imediatamente, eu passei a usar os decorators de método apenas para guardar metadata, e deixei o decorator de classe responsável por ler esses metadados e montar as rotas finais no router.

Outra coisa foi que eu não queria importar cada controller manualmente no servidor, então implementei um loader que percorre diretórios, encontra arquivos com padrão de nome e os importa dinamicamente.

O servidor fosse apenas um orquestrador. Ele recebe a requisição, limpa a URL, pergunta ao router qual handler deve ser usado, instancia o controller correto e chama o método dinamicamente.