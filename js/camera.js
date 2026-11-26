async function capturarFoto() {
    const video = document.getElementById("video");
    const canvas = document.getElementById("canvas");
    const aviso = document.getElementById("aviso-camera");

    let stream;

    try {
        if (!navigator.mediaDevices?.getUserMedia) {
            throw new Error("Câmera indisponível neste navegador.");
        }

        stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: "user"
            },
            audio: false
        });

        video.srcObject = stream;
        video.hidden = false;
        aviso.hidden = true;

        await video.play();

        await new Promise(resolve => setTimeout(resolve, 1500));

        if (!video.videoWidth || !video.videoHeight) {
            throw new Error("Não foi possível capturar a imagem.");
        }

        canvas.width = Math.min(video.videoWidth, 480);
        canvas.height = Math.round(
            video.videoHeight * canvas.width / video.videoWidth
        );

        const contexto = canvas.getContext("2d");

        contexto.drawImage(
            video,
            0,
            0,
            canvas.width,
            canvas.height
        );

        return canvas.toDataURL("image/jpeg", 0.7);

    } catch (erro) {
        if (erro.name === "NotAllowedError") {
            throw new Error("Permissão da câmera negada.");
        }

        if (erro.name === "NotFoundError") {
            throw new Error("Nenhuma câmera encontrada.");
        }

        if (erro.name === "NotReadableError") {
            throw new Error("Não foi possível acessar a câmera.");
        }

        throw erro;

    } finally {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }

        video.srcObject = null;
        video.hidden = true;
        aviso.hidden = false;
    }
}