import { Share2 } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card } from "../ui/card";

interface ShareButtonProps {
  url?: string;
  title?: string;
  description?: string;
  image?: string;
  className?: string;
  variant?: "default" | "icon" | "text";
}

const SOCIAL_MEDIA_COLORS = {
  facebook: "#1877F2",
  twitter: "#1DA1F2",
  whatsapp: "#25D366",
  telegram: "#0088cc",
  copy: "#6B7280",
};

export const ShareButton = ({
  url,
  title = "",
  description = "",
  image = "",
  className = "",
  variant = "default",
}: ShareButtonProps) => {
  const handleShare = async (platform: string) => {
    // Get the current URL if none provided
    const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
    
    // Create share data object
    const shareData = {
      title: title,
      text: description,
      url: shareUrl,
    };

    try {
      switch (platform) {
        case 'copy':
          await navigator.clipboard.writeText(shareUrl);
          toast.success("Link copied to clipboard!");
          break;

        case 'native':
          if (typeof navigator.share !== 'undefined') {
            await navigator.share(shareData);
          } else {
            toast.error("Web Share API not supported");
          }
          break;

        case 'facebook':
          const fbUrl = new URL('https://www.facebook.com/sharer/sharer.php');
          fbUrl.searchParams.append('u', shareUrl);
          if (title) fbUrl.searchParams.append('quote', title);
          window.open(fbUrl.toString(), '_blank', 'width=600,height=400');
          break;

        case 'twitter':
          const twitterUrl = new URL('https://twitter.com/intent/tweet');
          twitterUrl.searchParams.append('url', shareUrl);
          if (title) twitterUrl.searchParams.append('text', title);
          window.open(twitterUrl.toString(), '_blank', 'width=600,height=400');
          break;

        case 'whatsapp':
          const whatsappUrl = new URL('https://api.whatsapp.com/send');
          const whatsappText = `${title}\n\n${description}\n\n${shareUrl}`;
          whatsappUrl.searchParams.append('text', whatsappText);
          window.open(whatsappUrl.toString(), '_blank');
          break;

        case 'telegram':
          const telegramUrl = new URL('https://t.me/share/url');
          telegramUrl.searchParams.append('url', shareUrl);
          if (title) telegramUrl.searchParams.append('text', `${title}\n\n${description}`);
          window.open(telegramUrl.toString(), '_blank', 'width=600,height=400');
          break;

        case 'linkedin':
          const linkedinUrl = new URL('https://www.linkedin.com/sharing/share-offsite/');
          linkedinUrl.searchParams.append('url', shareUrl);
          window.open(linkedinUrl.toString(), '_blank', 'width=600,height=400');
          break;
      }
    } catch (error) {
      toast.error("Failed to share. Please try again.");
    }
  };

  const renderTrigger = () => {
    switch (variant) {
      case "icon":
        return (
          <button className={`p-2 rounded-full hover:bg-gray-100 transition-colors ${className}`}>
            <Share2 className="w-2 h-3" />
          </button>
        );
      case "text":
        return (
          <button className={`flex items-center gap-2 hover:text-primary transition-colors ${className}`}>
            <Share2 className="w-3 h-3" />
            <span>Share</span>
          </button>
        );
      default:
        return (
          <Card className={`px-3 py-2 rounded-[12px] shadow bg-primary-yellow cursor-pointer hover:bg-yellow-600 transition-colors ${className}`}>
            <div className="flex items-center gap-1">
              <Share2 className="w-3 h-3 text-white text-xs" />
              <span className="text-sm text-white">Share</span>
            </div>
          </Card>
        );
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {renderTrigger()}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {typeof navigator.share !== 'undefined' && (
          <DropdownMenuItem 
            onClick={() => handleShare('native')}
            className="hover:bg-gray-100"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            <span>Share...</span>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem 
          onClick={() => handleShare('copy')}
          className="hover:bg-gray-100"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
          <span style={{ color: SOCIAL_MEDIA_COLORS.copy }}>Copy Link</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleShare('facebook')}
          className="hover:bg-gray-100"
        >
          <svg className="w-4 h-4 mr-2" fill={SOCIAL_MEDIA_COLORS.facebook} viewBox="0 0 24 24">
            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
          </svg>
          <span style={{ color: SOCIAL_MEDIA_COLORS.facebook }}>Facebook</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleShare('twitter')}
          className="hover:bg-gray-100"
        >
          <svg className="w-4 h-4 mr-2" fill={SOCIAL_MEDIA_COLORS.twitter} viewBox="0 0 24 24">
            <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
          </svg>
          <span style={{ color: SOCIAL_MEDIA_COLORS.twitter }}>Twitter</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleShare('whatsapp')}
          className="hover:bg-gray-100"
        >
          <svg className="w-4 h-4 mr-2" fill={SOCIAL_MEDIA_COLORS.whatsapp} viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <span style={{ color: SOCIAL_MEDIA_COLORS.whatsapp }}>WhatsApp</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleShare('telegram')}
          className="hover:bg-gray-100"
        >
          <svg className="w-4 h-4 mr-2" fill={SOCIAL_MEDIA_COLORS.telegram} viewBox="0 0 24 24">
            <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
          </svg>
          <span style={{ color: SOCIAL_MEDIA_COLORS.telegram }}>Telegram</span>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleShare('linkedin')}
          className="hover:bg-gray-100"
        >
          <svg className="w-4 h-4 mr-2" fill="#0077B5" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
          <span style={{ color: "#0077B5" }}>LinkedIn</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}; 