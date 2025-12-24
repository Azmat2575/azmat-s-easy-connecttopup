import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useResellerProfile, useUpdateWhiteLabelSettings } from '@/hooks/useResellerData';
import { toast } from 'sonner';
import {
  Globe,
  ExternalLink,
  Shield,
  Palette,
  Image,
  Settings,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

const ResellerWhiteLabel = () => {
  const { data: profile, isLoading } = useResellerProfile();
  const updateSettings = useUpdateWhiteLabelSettings();
  
  const [domain, setDomain] = useState('');
  const [enabled, setEnabled] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (profile) {
      setDomain(profile.white_label_domain || '');
      setEnabled(profile.white_label_enabled || false);
    }
  }, [profile]);

  useEffect(() => {
    if (profile) {
      const domainChanged = domain !== (profile.white_label_domain || '');
      const enabledChanged = enabled !== (profile.white_label_enabled || false);
      setHasChanges(domainChanged || enabledChanged);
    }
  }, [domain, enabled, profile]);

  const handleSave = async () => {
    try {
      await updateSettings.mutateAsync({ domain, enabled });
      toast.success('White label settings updated successfully');
      setHasChanges(false);
    } catch (error) {
      toast.error('Failed to update settings');
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  const features = [
    {
      icon: Globe,
      title: 'Custom Domain',
      description: 'Use your own domain for a fully branded experience',
      enabled: true,
    },
    {
      icon: Palette,
      title: 'Custom Branding',
      description: 'Upload your logo and customize colors',
      enabled: false,
      comingSoon: true,
    },
    {
      icon: Image,
      title: 'Custom Assets',
      description: 'Upload custom banners and images',
      enabled: false,
      comingSoon: true,
    },
    {
      icon: Shield,
      title: 'SSL Certificate',
      description: 'Free SSL certificate for your domain',
      enabled: true,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">White Label Settings</h1>
        <p className="text-muted-foreground">Customize your reseller platform</p>
      </div>

      {/* Status Overview */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-2xl ${enabled ? 'bg-green-500/10' : 'bg-muted'}`}>
                <Globe className={`h-8 w-8 ${enabled ? 'text-green-500' : 'text-muted-foreground'}`} />
              </div>
              <div>
                <h2 className="text-xl font-semibold">White Label Status</h2>
                <div className="flex items-center gap-2 mt-1">
                  {enabled ? (
                    <>
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-green-500">Active</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Inactive</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            {domain && enabled && (
              <Button variant="outline" asChild>
                <a href={`https://${domain}`} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Visit Site
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Domain Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Domain Configuration
          </CardTitle>
          <CardDescription>
            Configure your custom domain for white label access
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <p className="font-medium">Enable White Label</p>
              <p className="text-sm text-muted-foreground">
                Activate your custom branded platform
              </p>
            </div>
            <Switch
              checked={enabled}
              onCheckedChange={setEnabled}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="domain">Custom Domain</Label>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  https://
                </span>
                <Input
                  id="domain"
                  placeholder="yourbrand.com"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="pl-16"
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Point your domain's DNS A record to our servers after configuration
            </p>
          </div>

          <div className="p-4 bg-muted/50 rounded-lg border border-border">
            <h4 className="font-medium mb-2">DNS Configuration</h4>
            <div className="space-y-2 text-sm font-mono">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type:</span>
                <span>A</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span>@</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Value:</span>
                <span>76.76.21.21</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">TTL:</span>
                <span>3600</span>
              </div>
            </div>
          </div>

          {hasChanges && (
            <Button 
              onClick={handleSave} 
              className="w-full"
              disabled={updateSettings.isPending}
            >
              {updateSettings.isPending ? 'Saving...' : 'Save Changes'}
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {features.map((feature) => (
          <Card key={feature.title} className={feature.comingSoon ? 'opacity-75' : ''}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl ${feature.enabled ? 'bg-primary/10' : 'bg-muted'}`}>
                  <feature.icon className={`h-6 w-6 ${feature.enabled ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{feature.title}</h3>
                    {feature.comingSoon && (
                      <Badge variant="secondary" className="text-xs">Coming Soon</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {feature.description}
                  </p>
                </div>
                {feature.enabled && !feature.comingSoon && (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ResellerWhiteLabel;
