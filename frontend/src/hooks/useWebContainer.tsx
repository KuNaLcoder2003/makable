
import { WebContainer } from '@webcontainer/api';
import { useEffect, useState } from 'react';

const useWebContiner = () => {
    const [webcontainer, setWebcontainer] = useState<WebContainer>()
    async function main() {
        const webcontainerInstance = await WebContainer.boot();
        setWebcontainer(webcontainerInstance)
    }

    useEffect(() => {
        main()
    }, [])

    return webcontainer
}

export default useWebContiner;