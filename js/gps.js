function obterLocalizacao() {
    return new Promise((resolve, reject) => {

        if (!navigator.geolocation) {
            reject(new Error("Geolocalização não suportada."));
            return;
        }

        navigator.geolocation.getCurrentPosition(
            posicao => {
                resolve({
                    latitude: posicao.coords.latitude,
                    longitude: posicao.coords.longitude
                });
            },

            erro => {
                switch (erro.code) {
                    case 1:
                        reject(new Error("Permissão de localização negada."));
                        break;

                    case 2:
                        reject(new Error("Localização indisponível."));
                        break;

                    case 3:
                        reject(new Error("Tempo de localização esgotado."));
                        break;

                    default:
                        reject(new Error("Erro ao obter localização."));
                }
            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        );

    });
}