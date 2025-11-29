import { motion } from "framer-motion";

export default function About() {
    return (
        <div className="min-h-screen bg-background pt-32 pb-20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-8">
                        About <span className="text-gradient">ClipLoom</span>
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                        We are a team of creators, engineers, and designers passionate about the future of content creation.
                        Our mission is to empower storytellers to reach their full potential by removing the friction of distribution.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-bold mb-4">Our Story</h2>
                        <p className="text-muted-foreground mb-4">
                            ClipLoom started when we realized that great content was dying on the vine simply because creators didn't have the time to reformat it for every platform.
                        </p>
                        <p className="text-muted-foreground">
                            We built an AI engine that understands context, pacing, and emotion to automatically generate the best possible clips from your long-form videos.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="relative aspect-square rounded-2xl overflow-hidden bg-white/5 border border-white/10"
                    >
                        {/* Placeholder for Team/Office Image */}
                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                            Team Image Placeholder
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
