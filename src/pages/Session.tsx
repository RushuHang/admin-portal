import { useState } from "react";
import { Calendar } from "../components/Calendar";

const Session = () => {
    const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);
    
    return (
        <>
            <Calendar
              selectedSessionId={selectedSessionId}
              onSessionSelect={(id: string) => setSelectedSessionId(id)} />
        </>
    )
}

export default Session