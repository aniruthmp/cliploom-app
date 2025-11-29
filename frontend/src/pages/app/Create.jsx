import { Button } from "../../components/ui/Button";
import { Card, CardContent } from "../../components/ui/Card";
import { Upload, Youtube, Instagram, FileVideo } from "lucide-react";
import { motion } from "framer-motion";

export default function Create() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">Create New Project</h1>
                <p className="text-muted-foreground">Upload a video or paste a link to get started.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Upload File */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <Card className="h-full border-dashed border-2 border-white/20 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                        <CardContent className="flex flex-col items-center justify-center h-64 md:h-80">
                            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Upload className="w-10 h-10 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Upload Video</h3>
                            <p className="text-muted-foreground text-center max-w-xs mb-6">
                                Drag and drop your video file here, or click to browse.
                            </p>
                            <Button variant="outline">Select File</Button>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Import from Link */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card className="h-full bg-white/5 border-white/10">
                        <CardContent className="flex flex-col justify-center h-64 md:h-80 space-y-6">
                            <div className="text-center">
                                <h3 className="text-xl font-bold mb-2">Import from Link</h3>
                                <p className="text-muted-foreground">Paste a URL from YouTube, TikTok, or Instagram.</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center p-4 rounded-lg bg-black/20 border border-white/10 hover:border-primary/50 cursor-pointer transition-colors">
                                    <Youtube className="w-6 h-6 text-red-500 mr-4" />
                                    <span className="font-medium">YouTube Video URL</span>
                                </div>
                                <div className="flex items-center p-4 rounded-lg bg-black/20 border border-white/10 hover:border-primary/50 cursor-pointer transition-colors">
                                    <Instagram className="w-6 h-6 text-pink-500 mr-4" />
                                    <span className="font-medium">Instagram Reel URL</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            <div className="pt-8 border-t border-white/10">
                <h3 className="text-lg font-bold mb-4">Recent Uploads</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center p-3 rounded-lg bg-white/5 border border-white/10">
                            <div className="w-10 h-10 rounded bg-gray-800 flex items-center justify-center mr-3">
                                <FileVideo className="w-5 h-5 text-muted-foreground" />
                            </div>
                            <div className="overflow-hidden">
                                <p className="font-medium truncate">raw_footage_v{i}.mp4</p>
                                <p className="text-xs text-muted-foreground">2.4 GB • 2 days ago</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
