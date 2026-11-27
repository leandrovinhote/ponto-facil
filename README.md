# Ponto Fácil

Projeto desenvolvido para a disciplina de Desenvolvimento Web, utilizando HTML, CSS e JavaScript puro.

## Objetivo

Desenvolver um sistema de registro de ponto para funcionários que trabalham em home office ou em atividades externas.

## Funcionalidades

- Registro de entrada e saída.
- Captura automática de foto pela câmera.
- Captura da latitude e longitude.
- Relógio em tempo real.
- Status da jornada de trabalho.
- Cálculo das horas trabalhadas no dia.
- Histórico diário com data e horário.
- Visualização dos detalhes de cada registro.
- Indicador de conexão online e offline.
- Armazenamento local dos dados.
- Interface responsiva.
- Funcionamento offline após o primeiro acesso.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript Vanilla
- MediaDevices API
- Geolocation API
- Canvas API
- LocalStorage
- Service Worker

## Acesso ao projeto

https://leandrovinhote.github.io/ponto-facil/

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Execute o arquivo index.html utilizando o Live Server.
4. Permita o acesso à câmera e à localização.
5. Clique em Registrar Entrada ou Registrar Saída.

O projeto precisa ser executado em localhost ou HTTPS para acessar as APIs do navegador.

## Organização dos arquivos

- index.html: estrutura da página.
- css/style.css: estilização da interface.
- js/camera.js: captura da foto.
- js/gps.js: captura da localização.
- js/storage.js: armazenamento dos registros.
- js/script.js: lógica principal do sistema.
- sw.js: funcionamento offline.

## Principais desafios

- Trabalhar com operações assíncronas.
- Manipular os elementos do DOM.
- Converter a imagem da câmera em Base64.
- Tratar erros e permissões do navegador.
- Armazenar os registros no LocalStorage.
- Calcular as horas trabalhadas.
- Permitir o funcionamento offline.

## Observações

A aplicação realiza a captura facial como comprovante do registro, sem reconhecimento da identidade do funcionário.

A localização offline depende dos recursos disponíveis no dispositivo.

Os registros ficam armazenados no navegador utilizado.

O indicador de conexão utiliza o estado de rede informado pelo navegador.

## Equipe

- Anthony
- Luan Felipe
- Arlen
- Leandro

## Professor

Marcos André L. Costa