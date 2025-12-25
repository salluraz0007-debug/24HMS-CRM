import { useEffect, useState } from "react";
import { useRoute } from "wouter";
import { useVideoAccess } from "@/hooks/use-video";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function VideoInterview() {
  const [match, params] = useRoute("/interview/:roomName");
  const roomName = params?.roomName;
  const [isJoined, setIsJoined] = useState(false);

  if (!roomName) return <div>Invalid Room</div>;

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold">Video Interview</h1>
          <p className="text-muted-foreground">Room: {roomName}</p>
        </div>
        <Button variant="destructive" onClick={() => window.close()}>End Call</Button>
      </div>

      <Card className="flex-1 bg-black overflow-hidden relative shadow-2xl">
        {!isJoined ? (
          <div className="absolute inset-0 flex items-center justify-center bg-muted/10">
            <div className="text-center">
              <h2 className="text-xl font-semibold mb-4">Ready to join?</h2>
              <Button size="lg" onClick={() => setIsJoined(true)}>Join Interview Room</Button>
            </div>
          </div>
        ) : (
          <iframe
            src={`https://meet.jit.si/${roomName}#config.prejoinPageEnabled=false`}
            className="w-full h-full border-0"
            allow="camera; microphone; fullscreen; display-capture"
          />
        )}
      </Card>
    </div>
  );
}
