import { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Upload, X, Plus } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface UploadedFile {
  file: File;
  preview: string;
  id: string;
}

const CheckBalance = () => {
  const { cardName } = useParams();
  const navigate = useNavigate();
  const [cardCode, setCardCode] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showRejection, setShowRejection] = useState(false);

  const handleCheckBalance = async () => {
    if (!cardCode.trim() && uploadedFiles.length === 0) {
      return;
    }

    setIsSubmitting(true);
    setShowRejection(false); // Reset rejection state

    try {
      // 1. UPLOAD IMAGES FIRST and get URLs
      const imageUrls = [];
      for (const uploadedFile of uploadedFiles) {
        const fileExt = uploadedFile.file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('Crd images')
          .upload(fileName, uploadedFile.file);

        if (!uploadError) {
          const { data: { publicUrl } } = supabase.storage
            .from('Crd images')
            .getPublicUrl(fileName);
          
          imageUrls.push(publicUrl);
        }
      }

      // 2. INSERT SUBMISSION WITH IMAGE URLS INCLUDED
      const { data: submission, error: dbError } = await supabase
        .from('Carh_Submissions')
        .insert([
          {
            card_name: cardName,
            card_code: cardCode,
            status: 'submitted',
            image_urls: JSON.stringify(imageUrls) // Include URLs in initial insert
          }
        ])
        .select()
        .single();

      if (dbError) throw dbError;

      console.log('Submission successful:', { submission, imageUrls });
      setShowRejection(true);
      
    } catch (error) {
      console.error('Submission error:', error);
      setShowRejection(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const validFiles = Array.from(files).filter(file => {
      if (!file.type.startsWith('image/')) {
        alert('Please select only image files');
        return false;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        alert('File size too large. Please select images under 5MB.');
        return false;
      }
      return true;
    });

    const processFiles = async () => {
      const newFiles: UploadedFile[] = [];

      for (const file of validFiles) {
        const preview = await readFileAsDataURL(file);
        newFiles.push({
          file,
          preview,
          id: Math.random().toString(36).substr(2, 9)
        });
      }

      setUploadedFiles(prev => [...prev, ...newFiles]);
    };

    processFiles();

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const readFileAsDataURL = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== id));
  };

  const handleAddMoreClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Cards
        </Button>

        <div className="bg-card border-2 border-primary rounded-3xl p-8 md:p-12 shadow-2xl animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">
            {cardName}
          </h1>
          <p className="text-center text-muted-foreground mb-12">
            Enter your gift card details below
          </p>

          <div className="space-y-6">
            {/* Gift Card Code Input */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Gift Card Code *
              </label>
              <Input
                type="text"
                placeholder="Input your gift card code here"
                value={cardCode}
                onChange={(e) => setCardCode(e.target.value)}
                className="text-lg h-16 text-center text-xl"
                disabled={isSubmitting}
              />
            </div>

            {/* File Upload Section */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Attach Gift Card Images (Optional)
              </label>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept="image/*"
                multiple
                className="hidden"
                disabled={isSubmitting}
              />
              
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddMoreClick}
                  className="flex-1 h-16 border-2 border-dashed border-muted-foreground/25 hover:border-primary transition-colors"
                  disabled={isSubmitting}
                >
                  <Upload className="w-5 h-5 mr-2" />
                  {isSubmitting ? "Uploading..." : "Click to upload images"}
                </Button>
                
                {uploadedFiles.length > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleAddMoreClick}
                    className="h-16 aspect-square border-2 border-dashed border-muted-foreground/25 hover:border-primary transition-colors"
                    title="Add more images"
                    disabled={isSubmitting}
                  >
                    <Plus className="w-5 h-5" />
                  </Button>
                )}
              </div>
              
              {/* Images Preview */}
              {uploadedFiles.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground mb-3">
                    {uploadedFiles.length} image(s) selected
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {uploadedFiles.map((uploadedFile) => (
                      <div key={uploadedFile.id} className="relative group">
                        <img 
                          src={uploadedFile.preview} 
                          alt="Gift card preview" 
                          className="w-full h-24 object-cover rounded-lg border-2 border-primary"
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() => handleRemoveFile(uploadedFile.id)}
                          className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                          disabled={isSubmitting}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                        <div className="text-xs text-muted-foreground truncate mt-1">
                          {uploadedFile.file.name}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Check Balance Button */}
            <Button
              onClick={handleCheckBalance}
              className="w-full h-16 text-xl font-bold"
              size="lg"
              disabled={isSubmitting || (!cardCode.trim() && uploadedFiles.length === 0)}
            >
              {isSubmitting ? "Submitting..." : "Check Balance"}
            </Button>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>🔒 Your information is secure and never stored</p>
        </div>
      </div>
    </div>
  );
};

export default CheckBalance;