import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Play, SkipBack, SkipForward, Scissors, Type, Music, Settings, Download, Share2 } from "lucide-react";

export default function Editor() {
    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col lg:flex-row gap-6">
            {/* Main Preview Area */}
            <div className="flex-1 flex flex-col gap-4">
                <div className="flex-1 bg-black rounded-xl overflow-hidden relative border border-white/10 shadow-2xl">
                    {/* Mock Video Player */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center opacity-50">
                            <Play className="w-16 h-16 mx-auto mb-4" />
                            <p>Video Preview</p>
                        </div>
                    </div>

                    {/* Player Controls */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                        <div className="flex items-center justify-center gap-6">
                            <Button size="icon" variant="ghost" className="text-white hover:bg-white/20"><SkipBack className="w-5 h-5" /></Button>
                            <Button size="icon" variant="neon" className="rounded-full w-12 h-12"><Play className="w-5 h-5 fill-current" /></Button>
                            <Button size="icon" variant="ghost" className="text-white hover:bg-white/20"><SkipForward className="w-5 h-5" /></Button>
                        </div>
                        <div className="mt-4 h-1 bg-white/20 rounded-full overflow-hidden cursor-pointer">
                            <div className="h-full bg-primary w-1/3"></div>
                        </div>
                    </div>
                </div>

                {/* Timeline Mockup */}
                <div className="h-32 bg-white/5 rounded-xl border border-white/10 p-4 overflow-hidden relative">
                    <div className="absolute top-0 bottom-0 left-1/3 w-0.5 bg-red-500 z-10"></div>
                    <div className="flex gap-1 h-full items-center">
                        {[...Array(10)].map((_, i) => (
                            <div key={i} className="flex-1 h-16 bg-white/10 rounded overflow-hidden relative group cursor-pointer hover:bg-white/20">
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <Scissors className="w-4 h-4" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Sidebar Tools */}
            <div className="w-full lg:w-80 flex flex-col gap-4">
                <Card className="flex-1 bg-white/5 border-white/10 p-4 space-y-6 overflow-y-auto">
                    <div>
                        <h3 className="font-bold mb-4">Tools</h3>
                        <div className="grid grid-cols-2 gap-2">
                            <Button variant="outline" className="justify-start"><Scissors className="w-4 h-4 mr-2" /> Trim</Button>
                            <Button variant="outline" className="justify-start"><Type className="w-4 h-4 mr-2" /> Captions</Button>
                            <Button variant="outline" className="justify-start"><Music className="w-4 h-4 mr-2" /> Audio</Button>
                            <Button variant="outline" className="justify-start"><Settings className="w-4 h-4 mr-2" /> Adjust</Button>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">AI Suggestions</h3>
                        <div className="space-y-2">
                            <div className="p-3 rounded bg-primary/10 border border-primary/20 text-sm">
                                <p className="font-medium text-primary mb-1">Viral Moment Detected</p>
                                <p className="text-muted-foreground text-xs">00:45 - 01:12 has high energy.</p>
                            </div>
                            <div className="p-3 rounded bg-white/5 border border-white/10 text-sm">
                                <p className="font-medium mb-1">Silence Removal</p>
                                <p className="text-muted-foreground text-xs">Removed 4.2s of silence.</p>
                            </div>
                        </div>
                    </div>
                </Card>

                <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline"><Download className="w-4 h-4 mr-2" /> Export</Button>
                    <Button variant="neon"><Share2 className="w-4 h-4 mr-2" /> Publish</Button>
                </div>
            </div>
        </div>
    );
}
