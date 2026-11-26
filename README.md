# Ponto Fácil

Projeto desenvolvido para a disciplina de Desenvolvimento Web, utilizando HTML, CSS e JavaScript puro.

## Objetivo

Desenvolver um sistema de registro de ponto para funcionários que trabalham em home office ou em atividades externas.

## Funcionalidades

- Registro de entrada e saída.
- Captura automática de foto pela câmera.
- Captura da latitude e longitude.
- Histórico diário de registros.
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

## Como executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Execute o arquivo index.html utilizando o Live Server.
4. Permita o acesso à câmera e à localização.
5. Clique em Registrar Entrada ou Registrar Saída.

O projeto precisa ser executado em localhost ou HTTPS para acessar as APIs do navegador.

## Principais desafios

- Trabalhar com operações assíncronas da câmera e da localização.
- Converter a imagem da câmera em Base64 utilizando Canvas.
- Tratar erros e permissões do navegador.
- Armazenar os registros no LocalStorage.
- Permitir o funcionamento offline utilizando Service Worker.

## Observações

A aplicação realiza a captura facial como comprovante do registro, sem reconhecimento da identidade do funcionário.

A localização offline depende dos recursos disponíveis no dispositivo.

Os registros ficam armazenados no navegador utilizado.

## Equipe

- Anthony
- Luan Felipe
- Arlen
- Leandro

## Professor

Marcos André L. Costa