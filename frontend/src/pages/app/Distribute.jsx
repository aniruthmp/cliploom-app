import { Button } from "../../components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/Card";
import { Youtube, Instagram, Linkedin, Twitter, Check } from "lucide-react";

export default function Distribute() {
    const platforms = [
        { name: "YouTube Shorts", icon: Youtube, color: "text-red-500", connected: true },
        { name: "Instagram Reels", icon: Instagram, color: "text-pink-500", connected: true },
        { name: "TikTok", icon: FileVideo, color: "text-cyan-500", connected: false }, // Using generic icon for TikTok if not available
        { name: "LinkedIn", icon: Linkedin, color: "text-blue-600", connected: false },
        { name: "Twitter / X", icon: Twitter, color: "text-white", connected: true },
    ];

    // Mock import for FileVideo since I used it above
    function FileVideo(props) {
        return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="m10 13 2.5 1.5L15 13" /></svg>
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">Distribution Hub</h1>
                <p className="text-muted-foreground">Manage your connected accounts and publish content.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {platforms.map((platform) => (
                    <Card key={platform.name} className="bg-white/5 border-white/10">
                        <CardContent className="flex items-center justify-between p-6">
                            <div className="flex items-center space-x-4">
                                <div className={`p-3 rounded-full bg-white/5 ${platform.color}`}>
                                    <platform.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold">{platform.name}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        {platform.connected ? "Connected as @username" : "Not connected"}
                                    </p>
                                </div>
                            </div>
                            <Button variant={platform.connected ? "outline" : "default"} size="sm">
                                {platform.connected ? "Disconnect" : "Connect"}
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle>Auto-Publish Settings</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                            <div>
                                <p className="font-medium">Publish immediately after processing</p>
                                <p className="text-sm text-muted-foreground">Automatically post to connected accounts when export is ready.</p>
                            </div>
                            <div className="h-6 w-11 bg-primary rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                            <div>
                                <p className="font-medium">Smart Scheduling</p>
                                <p className="text-sm text-muted-foreground">Let AI decide the best time to post for maximum engagement.</p>
                            </div>
                            <div className="h-6 w-11 bg-white/20 rounded-full relative cursor-pointer">
                                <div className="absolute left-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
