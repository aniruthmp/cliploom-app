import { Zap } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
    return (
        <footer className="bg-background border-t border-white/10 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                                <Zap className="w-5 h-5 text-white" fill="currentColor" />
                            </div>
                            <span className="text-xl font-bold font-heading tracking-tight">ClipLoom</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Transform your content into viral clips with AI.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link to="/features" className="hover:text-primary">Features</Link></li>
                            <li><Link to="/pricing" className="hover:text-primary">Pricing</Link></li>
                            <li><Link to="/roadmap" className="hover:text-primary">Roadmap</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link to="/about" className="hover:text-primary">About</Link></li>
                            <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
                            <li><Link to="/careers" className="hover:text-primary">Careers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link to="/privacy" className="hover:text-primary">Privacy</Link></li>
                            <li><Link to="/terms" className="hover:text-primary">Terms</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} ClipLoom AI. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
