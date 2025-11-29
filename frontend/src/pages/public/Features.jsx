import { features } from "../../data/public";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/Card";
import { motion } from "framer-motion";
import { Wand2, Share2, Zap, Play, CheckCircle2, BarChart3, Calendar, Type, Fingerprint } from "lucide-react";

export default function Features() {
    return (
        <div className="min-h-screen bg-background pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Powerful Features for <span className="text-gradient">Modern Creators</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        Everything you need to repurpose content, grow your audience, and save time.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const Icon = { Wand2, Share2, Zap, Play, CheckCircle2, BarChart3, Calendar, Type, Fingerprint }[feature.icon] || Zap;
                        return (
                            <motion.div
                                key={feature.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="h-full hover:bg-white/5 transition-all duration-300 border-white/5 hover:border-primary/50 group">
                                    <CardHeader>
                                        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                            <Icon className="w-7 h-7 text-primary" />
                                        </div>
                                        <CardTitle className="text-2xl">{feature.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
