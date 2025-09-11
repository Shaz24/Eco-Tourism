import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Languages, Volume2, Copy, ArrowLeftRight, Mic, BookOpen } from "lucide-react";

const LanguageTranslator = () => {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [fromLanguage, setFromLanguage] = useState("english");
  const [toLanguage, setToLanguage] = useState("hindi");
  const [isTranslating, setIsTranslating] = useState(false);

  const languages = [
    { id: "english", name: "English", code: "en", native: "English" },
    { id: "hindi", name: "Hindi", code: "hi", native: "हिंदी" },
    { id: "santali", name: "Santali", code: "sat", native: "ᱥᱟᱱᱛᱟᱲᱤ" },
    { id: "mundari", name: "Mundari", code: "unr", native: "मुंडारी" },
    { id: "ho", name: "Ho", code: "hoc", native: "𑣙𑣉" },
    { id: "kurukh", name: "Kurukh", code: "kru", native: "𑂍𑂳𑂩𑂳𑂎" },
    { id: "bengali", name: "Bengali", code: "bn", native: "বাংলা" }
  ];

  const commonPhrases = [
    {
      category: "Greetings",
      phrases: [
        { english: "Hello", hindi: "नमस्ते", santali: "ᱡᱚᱦᱟᱨ", pronunciation: "namaste / johar" },
        { english: "Thank you", hindi: "धन्यवाد", santali: "ᱡᱚᱦᱟᱨ", pronunciation: "dhanyawad / johar" },
        { english: "Good morning", hindi: "सुप्रभात", santali: "ᱵᱟᱝᱤᱡ ᱥᱟᱶᱠᱟᱨ", pronunciation: "suprabhat" },
        { english: "How are you?", hindi: "आप कैसे हैं?", santali: "ᱪᱮᱫ ᱦᱩᱭ ᱟᱠᱟᱱᱟ?", pronunciation: "aap kaise hain?" }
      ]
    },
    {
      category: "Travel",
      phrases: [
        { english: "Where is...?", hindi: "कहाँ है...?", santali: "ᱚᱠᱟᱨᱮ ᱢᱮᱱᱟᱜᱼᱟ...?", pronunciation: "kahan hai?" },
        { english: "How much does this cost?", hindi: "इसकी कीमत क्या है?", santali: "ᱱᱚᱶᱟ ᱨᱮᱱᱟᱜ ᱜᱚᱱᱚᱝ ᱪᱮᱫ ᱠᱟᱱᱟ?", pronunciation: "iski keemat kya hai?" },
        { english: "I need help", hindi: "मुझे मदद चाहिए", santali: "ᱤᱧ ᱜᱚᱲᱚ ᱞᱟᱜᱟᱣᱟ", pronunciation: "mujhe madad chahiye" },
        { english: "Can you help me?", hindi: "क्या आप मेरी मदद कर सकते हैं?", santali: "ᱪᱮ ᱟᱢ ᱤᱧᱟᱜ ᱜᱚᱲᱚ ᱫᱟᱲᱮᱭᱟᱜᱼᱟᱢ?", pronunciation: "kya aap meri madad kar sakte hain?" }
      ]
    },
    {
      category: "Emergency",
      phrases: [
        { english: "I need a doctor", hindi: "मुझे डॉक्टर की जरूरत है", santali: "ᱤᱧ ᱰᱟᱠᱛᱚᱨ ᱞᱟᱜᱟᱣᱟ", pronunciation: "mujhe doctor ki zarurat hai" },
        { english: "Call the police", hindi: "पुलिस को बुलाएं", santali: "ᱯᱩᱞᱤᱥ ᱠᱚ ᱦᱚᱦᱚ ᱢᱮ", pronunciation: "police ko bulayen" },
        { english: "Where is the hospital?", hindi: "अस्पताल कहाँ है?", santali: "ᱦᱟᱥᱯᱟᱛᱟᱞ ᱚᱠᱟᱨᱮ ᱢᱮᱱᱟᱜᱼᱟ?", pronunciation: "aspatal kahan hai?" }
      ]
    }
  ];

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    
    // Mock translation - in real implementation, this would be an API call
    setTimeout(() => {
      const mockTranslations = {
        "Hello": { hindi: "नमस्ते", santali: "ᱡᱚᱦᱟᱨ" },
        "Thank you": { hindi: "धन्यवाद", santali: "ᱡᱚᱦᱟᱨ" },
        "How are you?": { hindi: "आप कैसे हैं?", santali: "ᱪᱮᱫ ᱦᱩᱭ ᱟᱠᱟᱱᱟ?" },
        "Where is the market?": { hindi: "बाज़ार कहाँ है?", santali: "ᱦᱟᱴ ᱚᱠᱟᱨᱮ ᱢᱮᱱᱟᱜᱼᱟ?" }
      };

      const translation = mockTranslations[inputText] || { 
        hindi: "Translation not available", 
        santali: "Translation not available" 
      };
      
      setTranslatedText(translation[toLanguage] || "Translation not available");
      setIsTranslating(false);
    }, 1500);
  };

  const swapLanguages = () => {
    const temp = fromLanguage;
    setFromLanguage(toLanguage);
    setToLanguage(temp);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const speakText = (text, language) => {
    // Mock text-to-speech - in real implementation, this would use browser's speech synthesis
    console.log(`Speaking: ${text} in ${language}`);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6">
      {/* Translator Interface */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Languages className="h-5 w-5" />
            Language Translator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Language Selection */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">From</label>
              <select 
                value={fromLanguage} 
                onChange={(e) => setFromLanguage(e.target.value)}
                className="w-full p-2 border border-border rounded-md bg-background"
              >
                {languages.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.name} ({lang.native})
                  </option>
                ))}
              </select>
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={swapLanguages}
              className="mt-6"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </Button>
            
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">To</label>
              <select 
                value={toLanguage} 
                onChange={(e) => setToLanguage(e.target.value)}
                className="w-full p-2 border border-border rounded-md bg-background"
              >
                {languages.map((lang) => (
                  <option key={lang.id} value={lang.id}>
                    {lang.name} ({lang.native})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Translation Input/Output */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">
                  {languages.find(l => l.id === fromLanguage)?.name || "Source"}
                </label>
                <Button variant="ghost" size="sm">
                  <Mic className="h-4 w-4" />
                </Button>
              </div>
              <Textarea
                placeholder="Enter text to translate..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">
                  {languages.find(l => l.id === toLanguage)?.name || "Translation"}
                </label>
                <div className="flex gap-1">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => speakText(translatedText, toLanguage)}
                    disabled={!translatedText}
                  >
                    <Volume2 className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => copyToClipboard(translatedText)}
                    disabled={!translatedText}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <Textarea
                placeholder="Translation will appear here..."
                value={translatedText}
                readOnly
                rows={4}
                className="resize-none bg-muted"
              />
            </div>
          </div>

          <Button 
            onClick={handleTranslate} 
            disabled={!inputText.trim() || isTranslating}
            className="w-full"
          >
            {isTranslating ? "Translating..." : "Translate"}
          </Button>
        </CardContent>
      </Card>

      {/* Common Phrases */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Common Phrases
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {commonPhrases.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Badge variant="outline">{category.category}</Badge>
                </h4>
                <div className="space-y-3">
                  {category.phrases.map((phrase, phraseIndex) => (
                    <div key={phraseIndex} className="border border-border rounded-lg p-3 hover:bg-muted/50 transition-colors">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                        <div>
                          <span className="font-medium">EN:</span> {phrase.english}
                        </div>
                        <div>
                          <span className="font-medium">HI:</span> {phrase.hindi}
                        </div>
                        <div>
                          <span className="font-medium">Santali:</span> {phrase.santali}
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground mt-2">
                        <span className="font-medium">Pronunciation:</span> {phrase.pronunciation}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Language Tips */}
      <Card className="bg-gradient-cultural/10">
        <CardContent className="p-4">
          <h4 className="font-semibold mb-2">Language Tips for Tourists</h4>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>• Hindi is widely understood in urban areas</p>
            <p>• Santali is the most common tribal language</p>
            <p>• Learning basic greetings shows respect for local culture</p>
            <p>• Many tribal languages don't have written scripts</p>
            <p>• Local guides can help with language barriers</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LanguageTranslator;